import { EditorState } from '@codemirror/state';
import { EditorView, keymap, lineNumbers, drawSelection } from '@codemirror/view';
import { defaultKeymap, history, historyKeymap, indentWithTab } from '@codemirror/commands';
import { java } from '@codemirror/lang-java';
import { HighlightStyle, syntaxHighlighting, indentUnit } from '@codemirror/language';
import { tags } from '@lezer/highlight';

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
const input = lab.querySelector('#input');
const output = lab.querySelector('#output');
const status = lab.querySelector('#status');
const dialog = document.querySelector('dialog');
const expand = lab.querySelector('#expand');
const editor = new EditorView({ parent: lab.querySelector('#editor') });
const extensions = [
    java(), lineNumbers(), history(), drawSelection(), indentUnit.of('    '),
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

function message(text, state, error = false) {
    output.textContent = text;
    output.classList.toggle('error', error);
    output.classList.toggle('quiet', state === 'Siap');
    status.textContent = state;
    status.classList.toggle('error', error);
}

function finish() {
    clearTimeout(task.timer);
    task = null;
    run.classList.remove('running');
    run.querySelector('span').textContent = 'Jalankan';
    run.title = 'Jalankan (Ctrl atau ⌘ + Enter)';
}

export function stop(reason = 'Eksekusi dihentikan.') {
    if (!task) return;
    finish();
    // Menghentikan worker juga memutus perulangan yang tidak pernah selesai.
    runtime?.destroy();
    runtime = null;
    message(reason, 'Dihentikan');
}

function phase({ stage }) {
    if (!task) return;
    clearTimeout(task.timer);
    task.timer = setTimeout(() => stop('Batas waktu tercapai. Periksa koneksi atau kondisi perulanganmu.'), stage === 'run' ? 8000 : 60000);
    message(`${phases[stage]}…`, 'Memproses');
}

async function execute() {
    if (task) return stop();
    const code = editor.state.doc.toString();
    const stdin = input.value;
    if (!code.trim()) return message('Tulis kode di Main.java lebih dahulu.', 'Kode kosong', true);
    const job = {};
    task = job;
    run.classList.add('running');
    run.title = 'Hentikan eksekusi';
    run.querySelector('span').textContent = 'Hentikan';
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
        phase({ stage: 'compile' });
        const result = await runtime.run(code, { input: stdin });
        if (task !== job) return;
        const text = [result.stdout, result.stderr].filter(Boolean).join('\n');
        const failed = !result.ok || result.exitCode !== 0;
        message(text || (failed ? 'Periksa kelas Main dan metode main.' : 'Program selesai tanpa keluaran.'),
            failed ? 'Gagal' : 'Selesai', failed);
        output.scrollTop = 0;
    } catch (error) {
        if (task !== job) return;
        runtime?.destroy();
        runtime = null;
        message(`Java tidak dapat dijalankan. Gunakan browser terbaru yang mendukung WasmGC dan periksa koneksimu.\n${error.message}`, 'Gagal', true);
    } finally {
        if (task === job) {
            finish();
            // Pada layar pendek hasil bisa berada di bawah editor dan kotak masukan.
            if (run.getBoundingClientRect().top > 0 && output.getBoundingClientRect().bottom > innerHeight) {
                lab.querySelector('.terminal').scrollIntoView({ block: 'nearest' });
            }
        }
    }
}

function load({ code, input: stdin = '' }) {
    editor.setState(EditorState.create({ doc: code, extensions }));
    input.value = stdin;
    lab.querySelector('.stdin').open = current.input !== undefined || Boolean(stdin);
    message('Jalankan kode untuk melihat hasilnya.', 'Siap');
}

export function openLab(lesson, playground) {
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
    draftKey = playground ? `lab-${lesson.id}` : lesson.id;
    const source = lab.querySelector('#source');
    source.hidden = !lesson.source;
    if (lesson.source) {
        const kind = lesson.source.endsWith('/') ? 'tree' : 'blob';
        source.href = `https://github.com/LALUARIFTA/java-materi/${kind}/main/BelajarJava/src/${lesson.source}`;
    }
    lab.querySelector('#expected').textContent = lesson.expected;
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

run.addEventListener('click', execute);
lab.addEventListener('keydown', event => {
    if ((event.ctrlKey || event.metaKey) && event.key === 'Enter') {
        event.preventDefault();
        if (!task) execute();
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
