import { checkOutput, summarize } from './grading.js';

const report = document.querySelector('#assessment');
const heading = report.querySelector('[role="status"]');
const list = report.querySelector('.cases');
const meter = report.querySelector('progress');
const detail = report.querySelector('.grade-note');
const stale = report.querySelector('.stale');
const labels = { pass: 'Lulus', wrong: 'Belum sesuai', runtime: 'Galat program' };

export function clearReport(starting = false) {
    list.replaceChildren();
    heading.textContent = starting ? 'Menyiapkan Java…' : 'Siap diuji';
    heading.className = '';
    detail.textContent = starting ? 'Pengujian dilakukan di browser ini.' :
        'Tekan Nilai kode untuk menguji jawaban dengan semua kasus. Tab Input hanya digunakan oleh Jalankan.';
    meter.hidden = true;
    stale.hidden = true;
}

export function markEdited() {
    if (list.childElementCount || heading.classList.contains('failed')) stale.hidden = false;
}

export function interruptReport(text) {
    meter.hidden = true;
    heading.className = 'failed';
    heading.textContent = 'Penilaian tidak selesai';
    detail.textContent = text;
}

function addField(parent, label, value) {
    const name = document.createElement('span');
    name.textContent = label;
    const pre = document.createElement('pre');
    pre.textContent = value || '(kosong)';
    parent.append(name, pre);
}

function showCase(test, result, useInput) {
    const row = document.createElement('details');
    row.className = result.status;
    row.open = result.status !== 'pass' && !list.querySelector('details[open]');
    const summary = document.createElement('summary');
    summary.textContent = test.label;
    const badge = document.createElement('b');
    badge.textContent = labels[result.status];
    summary.append(badge);
    const values = document.createElement('div');
    values.className = 'case-values';
    addField(values, 'Input', test.input);
    addField(values, 'Harapan', test.expected);
    addField(values, 'Hasilmu', result.actual);
    const retry = document.createElement('button');
    retry.textContent = 'Coba input ini';
    retry.onclick = () => useInput(test.input);
    row.append(summary, values, retry);
    list.append(row);
}

// Satu worker hanya menerima satu eksekusi aktif. Tiap pemanggilan memulai program baru.
export async function grade(tests, runCase, useInput) {
    detail.textContent = 'Skor dihitung setelah semua kasus selesai.';
    meter.hidden = false;
    meter.max = tests.length;
    meter.value = 0;
    const results = [];
    for (const test of tests) {
        heading.textContent = `Menguji kasus ${results.length + 1} dari ${tests.length}…`;
        const run = await runCase(test.input);
        if (!run) return; // Dibatalkan, misalnya karena berpindah latihan.
        const result = checkOutput(test.expected, run);
        if (result.status === 'compile') {
            meter.hidden = true;
            heading.className = 'failed';
            heading.textContent = 'Kompilasi gagal';
            detail.textContent = 'Perbaiki kode sebelum dinilai. Skor terbaik tidak berubah.';
            list.replaceChildren();
            addField(list, 'Pesan kompilator', result.actual);
            return;
        }
        results.push(result);
        meter.value = results.length;
        showCase(test, result, useInput);
    }
    const { score, passed, total } = summarize(results);
    const complete = passed === total;
    heading.textContent = `Skor ${score}/100 · ${passed} dari ${total} lulus`;
    heading.className = complete ? 'complete' : 'partial';
    meter.hidden = true;
    detail.textContent = complete ? 'Semua kasus lulus. Latihan selesai!' :
        'Buka kasus untuk membandingkan hasil. Perbaiki kode dan nilai lagi.';
    return score;
}
