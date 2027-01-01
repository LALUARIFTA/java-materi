import { EditorState, StateEffect, StateField } from '@codemirror/state';
import { EditorView, Decoration, keymap, lineNumbers, drawSelection } from '@codemirror/view';
import { defaultKeymap, history, historyKeymap, indentWithTab } from '@codemirror/commands';
import { java } from '@codemirror/lang-java';
import { HighlightStyle, syntaxHighlighting, indentUnit } from '@codemirror/language';
import { tags } from '@lezer/highlight';
import { hints } from './hints.js';
import { grade, clearReport, interruptReport, markEdited } from './report.js';

const colors = HighlightStyle.define([
    { tag: tags.keyword, color: '#d5a4ff' },
    { tag: [tags.definition(tags.className), tags.typeName, tags.className], color: '#ffd28d' },
    { tag: [tags.function(tags.variableName), tags.function(tags.propertyName)], color: '#81caff' },
    { tag: tags.string, color: '#9ee8b5' },
    { tag: [tags.bool, tags.number], color: '#ffad83' },
    { tag: tags.comment, color: '#95a8bc', fontStyle: 'italic' },
    { tag: tags.operator, color: '#fe9fb4' }
]);
const lab = document.querySelector('#lab');
const run = lab.querySelector('#run');
const gradeButton = lab.querySelector('#grade');
const gradingTab = lab.querySelector('#tab-grade');
const predictTab = lab.querySelector('#tab-predict');
let onScore;
const input = lab.querySelector('#input');
const output = lab.querySelector('#output');
const status = lab.querySelector('#status');
const dialog = document.querySelector('#lab-dialog');
const tutor = document.querySelector('#tutor');
const guess = lab.querySelector('#guess');
const verdict = lab.querySelector('#verdict');
const tabs = [...lab.querySelectorAll('[role="tab"]')];
const predict = lab.querySelector('#predict form');
const expand = lab.querySelector('#expand');
const editor = new EditorView({ parent: lab.querySelector('#editor') });
const markHint = StateEffect.define();
const hintLine = StateField.define({
    create: () => Decoration.none,
    update(value, transaction) {
        if (transaction.docChanged) return Decoration.none;
        for (const effect of transaction.effects) {
            if (effect.is(markHint)) {
                return Decoration.set([Decoration.line({ class: 'cm-hint-line' }).range(effect.value)]);
            }
        }
        return value;
    },
    provide: field => EditorView.decorations.from(field)
});
const extensions = [
    java(), hintLine, lineNumbers(), history(), drawSelection(), indentUnit.of('    '),
    EditorView.updateListener.of(update => {
        if (!update.docChanged || !current?.tests) return;
        if (task?.grading) stop('Kode diubah. Tekan Nilai kode untuk menguji versi terbaru.');
        markEdited();
    }),
    EditorView.lineWrapping, EditorView.darkTheme.of(true),
    EditorView.contentAttributes.of({ 'aria-label': 'Kode Java', spellcheck: 'false' }),
    syntaxHighlighting(colors), keymap.of([...defaultKeymap, ...historyKeymap, indentWithTab])
];

const phases = { init: 'Menyiapkan Java', compile: 'Mengompilasi', generate: 'Membuat WebAssembly', run: 'Menjalankan' };
let runtime;
let task;
let current;
let draftKey;
const drafts = new Map();

function panel(id) {
    for (const tab of tabs) {
        const name = tab.getAttribute('aria-controls');
        const active = name === id;
        tab.setAttribute('aria-selected', String(active));
        tab.tabIndex = active ? 0 : -1;
        lab.querySelector(`#${name}`).hidden = !active;
    }
}
tabs.forEach(tab => {
    tab.onclick = () => panel(tab.getAttribute('aria-controls'));
    tab.onkeydown = event => {
        const visible = tabs.filter(item => !item.hidden);
        const index = visible.indexOf(tab);
        const positions = { ArrowLeft: index - 1, ArrowRight: index + 1, Home: 0, End: visible.length - 1 };
        if (!Object.hasOwn(positions, event.key)) return;
        event.preventDefault();
        const next = visible[(positions[event.key] + visible.length) % visible.length];
        next.focus();
        next.click();
    };
});
function updateInputMarker() {
    lab.querySelector('#tab-input').classList.toggle('has-input', input.value !== '');
}
input.addEventListener('input', updateInputMarker);

export function showHint() {
    const [anchor, text] = current.hint ?? hints[current.id];
    const doc = editor.state.doc;
    const offset = doc.toString().indexOf(anchor);
    const line = offset < 0 ? null : doc.lineAt(offset);
    tutor.querySelector('.sheet-topic').textContent = current.title;
    tutor.querySelector('#hint-text').textContent = text;
    tutor.querySelector('#hint-line').textContent = line
        ? `${line.number}  ${line.text.trim()}`
        : `Cari pada contoh awal: ${anchor}`;
    const locate = tutor.querySelector('#locate');
    locate.querySelector('span').textContent = line ? 'Sorot baris kode' : 'Kembali ke editor';
    locate.onclick = () => {
        tutor.close();
        editor.dom.scrollIntoView({ block: 'center' });
        if (line) {
            editor.dispatch({ effects: [markHint.of(line.from), EditorView.scrollIntoView(line.from, { y: 'center' })] });
        }
    };
    tutor.showModal();
}

function message(text, state, error = false) {
    output.textContent = text;
    output.classList.toggle('error', error);
    output.classList.toggle('quiet', state === 'Siap');
    status.textContent = state;
    status.classList.toggle('error', error);
}

function finish() {
    clearTimeout(task.timer);
    const { button, grading } = task;
    task = null;
    predict.querySelector('button').disabled = false;
    run.disabled = gradeButton.disabled = false;
    button.classList.remove('running');
    button.querySelector('span').textContent = grading ? 'Nilai kode' : 'Jalankan';
    button.title = grading ? 'Uji dengan semua kasus' : 'Jalankan (Ctrl atau ⌘ + Enter)';
}

export function stop(reason = 'Eksekusi dihentikan.') {
    if (!task) return;
    const { grading } = task;
    finish();
    // Menghentikan worker juga memutus perulangan yang tidak pernah selesai.
    runtime?.destroy();
    runtime = null;
    if (grading) {
        interruptReport(reason);
        status.textContent = 'Dihentikan';
    } else {
        message(reason, 'Dihentikan');
    }
}

function phase({ stage }) {
    if (!task) return;
    clearTimeout(task.timer);
    const limit = stage === 'init' ? 60000 : task.grading ? 12000 : stage === 'run' ? 8000 : 60000;
    task.timer = setTimeout(() => stop('Batas waktu tercapai. Periksa koneksi atau kondisi perulanganmu.'), limit);
    if (task.grading) {
        status.textContent = 'Menilai';
        status.classList.remove('error');
    } else {
        message(`${phases[stage]}…`, 'Memproses');
    }
}

function comparePrediction(prediction, stdout) {
    const first = stdout.split(/\r\n?|\n/, 1)[0].trim();
    const correct = first === prediction;
    verdict.hidden = false;
    verdict.classList.toggle('retry', !correct);
    if (!first) {
        verdict.textContent = stdout ? 'Baris pertama kosong. Coba cetak teks di awal program.' : 'Program tidak mencetak keluaran untuk dibandingkan.';
    } else {
        verdict.textContent = correct ? 'Tepat! Tebakanmu cocok dengan baris pertama.' :
            `Belum tepat. Kamu menebak “${prediction}”. Bandingkan dengan baris pertama di bawah.`;
    }
}

function tryInput(value) {
    input.value = value;
    updateInputMarker();
    panel('stdin');
    input.focus();
}

async function execute({ prediction = '', grading = false } = {}) {
    if (task) return stop();
    const moveFocus = predict.contains(document.activeElement);
    panel(grading ? 'assessment' : 'results');
    if (moveFocus) lab.querySelector('#tab-output').focus({ preventScroll: true });
    verdict.hidden = true;
    const code = editor.state.doc.toString();
    const stdin = input.value;
    if (grading) clearReport(true);
    if (!code.trim()) {
        if (grading) return interruptReport('Tulis solusi di Main.java sebelum menilai.');
        return message('Tulis kode di Main.java lebih dahulu.', 'Kode kosong', true);
    }
    const button = grading ? gradeButton : run;
    const job = { button, grading };
    task = job;
    predict.querySelector('button').disabled = true;
    run.disabled = grading;
    gradeButton.disabled = !grading;
    button.classList.add('running');
    button.title = 'Hentikan eksekusi';
    button.querySelector('span').textContent = 'Hentikan';
    try {
        if (!runtime) {
            phase({ stage: 'init' });
            const engine = await JavaWasm.createRuntime({
                onProgress(event) {
                    if (event.stage === 'init') return;
                    phase(event);
                }
            });
            if (task !== job) return engine.destroy();
            runtime = engine;
        }
        if (grading) {
            const score = await grade(current.tests, async testInput => {
                phase({ stage: 'compile' });
                const result = await runtime.run(code, { input: testInput });
                if (task === job) return result;
            }, tryInput);
            if (task !== job) return;
            status.textContent = score === undefined ? 'Gagal' : 'Selesai';
            status.classList.toggle('error', score === undefined);
            if (score !== undefined) onScore(current, score);
            return;
        }
        phase({ stage: 'compile' });
        const result = await runtime.run(code, { input: stdin });
        if (task !== job) return;
        const text = [result.stdout, result.stderr].filter(Boolean).join('\n');
        const failed = !result.ok || result.exitCode !== 0;
        if (prediction && !failed) comparePrediction(prediction, result.stdout);
        message(text || (failed ? 'Periksa kelas Main dan metode main.' : 'Program selesai tanpa keluaran.'),
            failed ? 'Gagal' : 'Selesai', failed);
        output.scrollTop = 0;
    } catch (error) {
        if (task !== job) return;
        runtime?.destroy();
        runtime = null;
        const reason = `Java tidak dapat dijalankan. Gunakan browser terbaru yang mendukung WasmGC dan periksa koneksimu.\n${error.message}`;
        if (grading) interruptReport(reason);
        message(reason, 'Gagal', true);
    } finally {
        if (task === job) {
            finish();
            // Pada layar pendek hasil bisa berada di bawah editor dan kotak masukan.
            const resultArea = grading ? lab.querySelector('#assessment h3') : output;
            if (button.getBoundingClientRect().top > 0 && resultArea.getBoundingClientRect().bottom > innerHeight) {
                lab.querySelector('.terminal-bar').scrollIntoView({ block: 'start' });
            }
        }
    }
}

function load({ code, input: stdin = '' }) {
    editor.setState(EditorState.create({ doc: code, extensions }));
    input.value = stdin;
    updateInputMarker();
    guess.value = '';
    guess.setCustomValidity('');
    verdict.hidden = true;
    panel(current.input !== undefined || stdin ? 'stdin' : 'results');
    if (current.tests) clearReport();
    message('Jalankan kode untuk melihat hasilnya.', 'Siap');
}

export function openLab(lesson, playground, handleScore) {
    stop();
    if (dialog.open) dialog.close();
    if (current) {
        const code = editor.state.doc.toString();
        if (code !== current.code || input.value !== (current.input ?? '')) {
            drafts.set(draftKey, { code, input: input.value });
        } else {
            drafts.delete(draftKey);
        }
    }
    current = lesson;
    onScore = handleScore;
    const coding = Boolean(lesson.tests);
    lab.classList.toggle('coding-lab', coding);
    gradeButton.hidden = gradingTab.hidden = !coding;
    predictTab.hidden = coding;
    lab.querySelector('.example-result').hidden = coding;
    draftKey = playground ? `lab-${lesson.id}` : lesson.id;
    const source = lab.querySelector('#source');
    source.hidden = !lesson.source;
    if (lesson.source) {
        const kind = lesson.source.endsWith('/') ? 'tree' : 'blob';
        source.href = `https://github.com/LALUARIFTA/java-materi/${kind}/main/BelajarJava/src/${lesson.source}`;
    }
    lab.querySelector('#expected').textContent = lesson.expected ?? '';
    lab.querySelector('.example-result').open = false;
    load(drafts.get(draftKey) ?? lesson);
}

let noticeTimer;
function notify(text) {
    const notice = lab.querySelector('#notice');
    notice.textContent = text;
    notice.hidden = false;
    clearTimeout(noticeTimer);
    noticeTimer = setTimeout(() => { notice.hidden = true; }, 2500);
}

guess.oninput = () => guess.setCustomValidity('');
predict.onsubmit = event => {
    event.preventDefault();
    const value = guess.value.trim();
    if (!value) {
        guess.setCustomValidity('Masukkan tebakan selain spasi.');
        guess.reportValidity();
        return;
    }
    execute({ prediction: value });
};
function runCurrent() {
    if (!task && !lab.querySelector('#predict').hidden && guess.value) {
        predict.requestSubmit();
    } else {
        execute();
    }
}
run.addEventListener('click', runCurrent);
gradeButton.addEventListener('click', () => execute({ grading: true }));
lab.addEventListener('keydown', event => {
    if ((event.ctrlKey || event.metaKey) && event.key === 'Enter') {
        event.preventDefault();
        if (!task) runCurrent();
    }
});
lab.querySelector('#reset').addEventListener('click', () => {
    stop();
    load(current);
    notify('Contoh awal dipulihkan');
});
lab.querySelector('#download').addEventListener('click', () => {
    const file = new Blob([editor.state.doc.toString()], { type: 'text/plain;charset=utf-8' });
    const link = document.createElement('a');
    link.download = 'Main.java';
    link.href = URL.createObjectURL(file);
    link.click();
    setTimeout(() => URL.revokeObjectURL(link.href), 1000);
});
lab.querySelector('#copy').addEventListener('click', async () => {
    try {
        await navigator.clipboard.writeText(editor.state.doc.toString());
        notify('Kode disalin');
    } catch {
        editor.focus();
        editor.dispatch({ selection: { anchor: 0, head: editor.state.doc.length } });
        notify('Tekan Ctrl+C atau ⌘+C untuk menyalin');
    }
});
expand.addEventListener('click', () => {
    if (dialog.open) return dialog.close();
    dialog.append(lab);
    dialog.showModal();
    expand.title = 'Kecilkan editor';
    expand.setAttribute('aria-label', expand.title);
    editor.requestMeasure();
    editor.focus();
});
dialog.addEventListener('close', () => {
    document.querySelector('.workspace').append(lab);
    expand.title = 'Perbesar editor';
    expand.setAttribute('aria-label', expand.title);
    editor.requestMeasure();
    expand.focus();
});
