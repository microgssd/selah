/** Builds the single-page version of Selah into web/dist. Run: node web/build.mjs [public address] */
import fs from 'node:fs';
import path from 'node:path';
import { build } from 'esbuild';

const root = path.resolve(import.meta.dirname, '..'), out = path.join(root, 'web/dist');
fs.rmSync(out, { recursive: true, force: true });
fs.mkdirSync(path.join(out, 'bible'), { recursive: true });

// Bible text: ten files per translation, about 400 KB each, one chapter per line.
const PARTS = [[1, 3], [4, 7], [8, 12], [13, 17], [18, 19], [20, 24], [25, 39], [40, 42], [43, 47], [48, 66]];
fs.writeFileSync(path.join(root, 'web/parts.ts'), `/** Made by build.mjs: the first and last book in each Bible file. */\nexport const PARTS: [number, number][] = ${JSON.stringify(PARTS)};\n`);
const bible = (t, b) => JSON.parse(fs.readFileSync(path.join(root, 'bible', t, `${b}.json`), 'utf8'));
for (const t of ['kjv', 'bsb', 'web'])
  PARTS.forEach(([a, z], i) => {
    const rows = [];
    for (let b = a; b <= z; b++) bible(t, b).forEach((v, c) => rows.push(JSON.stringify({ b, c: c + 1, v })));
    fs.writeFileSync(path.join(out, 'bible', `${t}-${i + 1}.json`), `[\n${rows.join(',\n')}\n]\n`);
  });

// Recordings: joined into files of about 3 MB. Every clip is a plain constant-rate MP3, so a slice of bytes plays by itself.
const media = path.join(root, 'media');
fs.mkdirSync(path.join(out, 'audio'), { recursive: true });
const index = {};
let part = 1, size = 0, buf = [];
const flush = () => { if (buf.length) fs.writeFileSync(path.join(out, 'audio', `part-${part}.mp3`), Buffer.concat(buf)); part++; size = 0; buf = []; };
for (const f of fs.readdirSync(media).filter((x) => x.endsWith('.mp3') && !x.includes('.tmp')).sort()) {
  const b = fs.readFileSync(path.join(media, f));
  if (size && size + b.length > 3_000_000) flush();
  index[f.slice(0, -4)] = [part, size, b.length];
  buf.push(b); size += b.length;
}
flush();
fs.writeFileSync(path.join(root, 'web/audio.ts'), `/** Made by build.mjs: file, first byte and length of each recording. */\nexport const AUDIO: Record<string, [number, number, number]> = ${JSON.stringify(index)};\n`);
fs.mkdirSync(path.join(out, 'files'), { recursive: true });
for (const f of fs.readdirSync(media).filter((x) => x.endsWith('.pdf'))) fs.copyFileSync(path.join(media, f), path.join(out, 'files', f));
fs.cpSync(path.join(root, 'public/prints'), path.join(out, 'prints'), { recursive: true });

const web = (f) => path.join(root, 'web', f);
const swap = {
  'next/link': web('nav.tsx'), 'next/navigation': web('nav.tsx'),
  '@/lib/bible': web('bible.ts'), '@/lib/platform': web('platform.ts'), '@/lib/lookup': web('lookup.ts'), '@/lib/auth-client': web('auth-client.ts'), '@/lib/daily': web('daily.ts'),
  '@/components/Speak': web('Speak.tsx'),
};
const pick = (base) => ['.tsx', '.ts', '/index.ts', ''].map((e) => base + e).find((f) => fs.existsSync(f) && fs.statSync(f).isFile());
await build({
  loader: { '.woff2': 'file', '.json': 'json' },
  entryPoints: { app: web('main.tsx') }, outdir: out, bundle: true, format: 'esm', target: 'es2020', jsx: 'automatic', charset: 'utf8', legalComments: 'none', logLevel: 'info',
  assetNames: 'fonts/[name]',
  define: { 'process.env.NODE_ENV': '"production"', 'process.env.NEXT_PUBLIC_CONTACT_EMAIL': '""', 'process.env.NEXT_PUBLIC_SELLER_NAME': '""', PAGE_URL: JSON.stringify(process.argv[2] ?? '') },
  plugins: [{ name: 'selah', setup(b) {
    b.onResolve({ filter: /^(next\/|@\/|\.\/|\.\.\/)/ }, (a) => {
      if (a.path.endsWith('.css') || a.path.endsWith('.woff2') || a.importer.includes('node_modules')) return;
      if (swap[a.path]) return { path: swap[a.path] };
      if (a.path.startsWith('next/')) return;
      const full = a.path.startsWith('@/') ? path.join(root, a.path.slice(2)) : path.join(a.resolveDir, a.path);
      const id = '@/' + path.relative(root, full).replace(/\\/g, '/');
      return { path: swap[id] ?? pick(full) };
    });
  } }],
});
fs.copyFileSync(web('index.html'), path.join(out, 'index.html'));
fs.copyFileSync(web('thumb.png'), path.join(out, 'thumb.png'));
