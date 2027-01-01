import { cp, mkdir, readFile } from 'node:fs/promises';
import { context } from 'esbuild';

const out = 'dist';
const runtime = 'node_modules/@live-codes/java-wasm';
await mkdir(`${out}/licenses`, { recursive: true });
await cp('web/public', out, { recursive: true });
await cp(`${runtime}/dist`, `${out}/java`, { recursive: true });
await cp(`${runtime}/THIRD-PARTY-NOTICES.md`, `${out}/licenses/java-notices.md`);
const lock = JSON.parse(await readFile('package-lock.json', 'utf8'));
for (const [path, pkg] of Object.entries(lock.packages)) {
    if (!path || pkg.dev) continue;
    const name = path.slice('node_modules/'.length).replaceAll('/', '-');
    await cp(`${path}/LICENSE`, `${out}/licenses/${name}.txt`);
}

const dev = process.argv.includes('--serve');
const site = await context({
    entryPoints: ['web/app.js'],
    outdir: out,
    bundle: true,
    format: 'esm',
    target: 'es2022',
    minify: !dev,
    loader: { '.woff2': 'file' },
    legalComments: 'eof'
});
if (dev) {
    await site.watch();
    const { port } = await site.serve({ servedir: out, host: '127.0.0.1', port: 4173 });
    console.log(`Kelas Java: http://127.0.0.1:${port}`);
} else {
    await site.rebuild();
    await site.dispose();
}
