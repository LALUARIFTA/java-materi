import { test } from 'node:test';
import assert from 'node:assert/strict';
import { checkOutput, summarize } from '../web/grading.js';

const run = stdout => ({ ok: true, exitCode: 0, stdout, stderr: '' });

test('keluaran lintas sistem boleh berbeda akhir baris dan spasi di akhir', () => {
    assert.equal(checkOutput('2\n4', run('2  \r\n4\t\r\n')).status, 'pass');
});

test('perbedaan huruf, baris, spasi internal, dan keluaran tambahan tetap dinilai', () => {
    for (const output of ['halo Java', 'Halo  Java', 'Halo\nJava', 'Halo Java\nlog', '']) {
        assert.equal(checkOutput('Halo Java', run(output)).status, 'wrong', output);
    }
});

test('hasil benar sebelum program gagal bukan jawaban yang lulus', () => {
    const crash = { ok: false, exitCode: 1, stdout: '12\n', stderr: '/ by zero', runMs: 0 };
    assert.equal(checkOutput('12', crash).status, 'runtime');
    const compiler = { ok: false, exitCode: 1, stdout: '', stderr: 'Main.java:3: error' };
    assert.equal(checkOutput('12', compiler).status, 'compile');
});

test('nilai parsial menghitung semua kasus, tidak hanya yang berhasil dijalankan', () => {
    const results = ['12', '46', '0', '-21', '0'].map((value, i) =>
        checkOutput(['12', '46', '-15', '-21', '0'][i], run(value)));
    assert.deepEqual(summarize(results), { passed: 4, total: 5, score: 80 });
});
