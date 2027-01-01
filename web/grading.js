// println menambah pemisah baris yang bisa berbeda antar sistem operasi.
function normalize(text) {
    return text.replace(/\r\n?/g, '\n').replace(/[ \t]+$/gm, '').replace(/\n$/, '');
}

export function checkOutput(expected, result) {
    if (!result.ok || result.exitCode !== 0) {
        // Java WASM hanya mengisi runMs jika program sempat dieksekusi.
        const status = result.runMs == null ? 'compile' : 'runtime';
        return { status, actual: [result.stdout, result.stderr].filter(Boolean).join('\n') };
    }
    const matches = normalize(result.stdout) === normalize(expected);
    return { status: matches ? 'pass' : 'wrong', actual: result.stdout };
}

export function summarize(results) {
    const total = results.length;
    const passed = results.filter(result => result.status === 'pass').length;
    return { passed, total, score: Math.round(100 * passed / total) };
}
