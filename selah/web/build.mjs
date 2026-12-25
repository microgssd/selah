/**
 * Builds Selah as one page, without a server. Run: node web/build.mjs <kind> [address]
 *   site     the website preview            -> web/dist
 *   preview  the app, to click through      -> web/dist-app
 *   android  the pages inside the Android app -> android/build/assets/_app   (address: your live site)
 */
import fs from 'node:fs';
import path from 'node:path';
import { build } from 'esbuild';

const kind = process.argv[2] ?? 'site', address = (process.argv[3] ?? '').replace(/\/$/, ''), app = kind !== 'site', android = kind === 'android';
if (!['site', 'preview', 'android'].includes(kind)) throw new Error('Choose site, preview or android.');
const root = path.resolve(import.meta.dirname, '..'), out = path.join(root, android ? 'android/build/assets/_app' : app ? 'web/dist-app' : 'web/dist');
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

// Which recordings are free is decided in one place, content/membership.ts.
const rules = path.join(root, 'web/.rules.mjs');
await build({ entryPoints: [path.join(root, 'content/membership.ts')], outfile: rules, format: 'esm', bundle: true, logLevel: 'error' });
const { isFree } = await import(rules);
fs.rmSync(rules);
const media = path.join(root, 'media'), VOICES = ['anna', 'thomas'], clips = (v) => fs.readdirSync(path.join(media, v)).filter((x) => x.endsWith('.mp3') && !x.includes('.tmp')).sort();
const pdfs = fs.readdirSync(media).filter((x) => x.endsWith('.pdf'));
if (android) {
  // Only the free recordings go inside the app. Members' recordings come from the site, which checks who is asking.
  const free = clips('anna').filter((f) => isFree(f.slice(0, -4)));
  for (const v of VOICES) { fs.mkdirSync(path.join(out, 'media', v), { recursive: true }); for (const f of free) fs.copyFileSync(path.join(media, v, f), path.join(out, 'media', v, f)); }
  for (const f of pdfs.filter((x) => isFree(x.slice(0, -4)))) fs.copyFileSync(path.join(media, f), path.join(out, 'media', f));
  fs.writeFileSync(path.join(root, 'web/free-audio.ts'), `/** Made by build.mjs: the recordings inside the Android app. */\nexport const FREE_AUDIO = new Set<string>(${JSON.stringify(free.map((f) => f.slice(0, -4)))});\n`);
} else {
  // Recordings are joined into files of about 6 MB. Every clip is a constant-rate MP3, so a slice of bytes plays by itself.
  fs.mkdirSync(path.join(out, 'audio'), { recursive: true });
  const index = {};
  for (const v of VOICES) {
    index[v] = {};
    let part = 1, size = 0, buf = [];
    const flush = () => { if (buf.length) fs.writeFileSync(path.join(out, 'audio', `${v}-${part}.mp3`), Buffer.concat(buf)); part++; size = 0; buf = []; };
    for (const f of clips(v)) {
      const b = fs.readFileSync(path.join(media, v, f));
      if (size && size + b.length > 6_500_000) flush();
      index[v][f.slice(0, -4)] = [part, size, b.length];
      buf.push(b); size += b.length;
    }
    flush();
  }
  fs.writeFileSync(path.join(root, 'web/audio.ts'), `/** Made by build.mjs: file, first byte and length of each recording. */\nexport const AUDIO: Record<string, Record<string, [number, number, number]>> = ${JSON.stringify(index)};\n`);
  fs.mkdirSync(path.join(out, 'files'), { recursive: true });
  for (const f of pdfs) fs.copyFileSync(path.join(media, f), path.join(out, 'files', f));
}
fs.cpSync(path.join(root, 'public/prints'), path.join(out, 'prints'), { recursive: true });
if (!app && fs.existsSync(path.join(root, 'public/app/selah-app.mp4'))) { fs.mkdirSync(path.join(out, 'app')); for (const f of ['selah-app.mp4', 'video.webp']) fs.copyFileSync(path.join(root, 'public/app', f), path.join(out, 'app', f)); }

const web = (f) => path.join(root, 'web', f);
const swap = {
  'next/link': web('nav.tsx'), 'next/navigation': web('nav.tsx'),
  '@/lib/bible': web('bible.ts'), '@/lib/platform': web('platform.ts'), '@/lib/lookup': web('lookup.ts'), '@/lib/auth-client': web('auth-client.ts'), '@/lib/daily': web('daily.ts'),
  '@/components/Speak': web('Speak.tsx'),
  ...(app ? { '@/components/Shell': web('app/AppShell.tsx'), '@/components/SiteHeader': web('app/SiteHeader.tsx'), 'real:header': path.join(root, 'components/SiteHeader.tsx') } : {}),
  ...(android ? { '@/lib/platform': web('native/platform.ts'), '@/lib/auth-client': web('native/auth-client.ts'), '@/components/Speak': web('native/Speak.tsx'), '@/web/Sync': path.join(root, 'components/Sync.tsx'), '@/web/Bridge': web('native/Bridge.tsx'), 'real:platform': path.join(root, 'lib/platform.ts'), 'real:auth': path.join(root, 'lib/auth-client.ts') } : {}),
};
const pick = (base) => ['.tsx', '.ts', '/index.ts', ''].map((e) => base + e).find((f) => fs.existsSync(f) && fs.statSync(f).isFile());
await build({
  loader: { '.woff2': 'file', '.json': 'json' },
  entryPoints: { app: web('main.tsx') }, outdir: out, bundle: true, format: 'esm', target: 'es2020', jsx: 'automatic', charset: 'utf8', legalComments: 'none', logLevel: 'info',
  assetNames: 'fonts/[name]',
  define: {
    'process.env.NODE_ENV': '"production"', PAGE_URL: JSON.stringify(address), SITE_URL: JSON.stringify(address), APP: String(app),
    ...Object.fromEntries(['CONTACT_EMAIL', 'SELLER_NAME', 'GOOGLE_CLIENT_ID', 'APK_URL', 'PLAY_URL', 'PAYPAL_URL', 'GA_ID'].map((k) => [`process.env.NEXT_PUBLIC_${k}`, JSON.stringify(k === 'GOOGLE_CLIENT_ID' ? '' : (process.env[`NEXT_PUBLIC_${k}`] ?? ''))])),
    // Inside the app, accounts, Google and Selah AI are on whenever a live address was given.
    ...Object.fromEntries(['ACCOUNTS', 'GOOGLE', 'AI'].map((k) => [`process.env.NEXT_PUBLIC_${k}`, android && address ? '"1"' : '""'])),
  },
  plugins: [{ name: 'selah', setup(b) {
    b.onResolve({ filter: /^(next\/|@\/|real:|\.\/|\.\.\/)/ }, (a) => {
      if (a.path.endsWith('.css') || a.path.endsWith('.woff2') || a.importer.includes('node_modules')) return;
      if (swap[a.path]) return { path: swap[a.path] };
      if (a.path.startsWith('next/')) return;
      const full = a.path.startsWith('@/') ? path.join(root, a.path.slice(2)) : path.join(a.resolveDir, a.path);
      const id = '@/' + path.relative(root, full).replace(/\\/g, '/');
      return { path: swap[id] ?? pick(full) };
    });
  } }],
});
if (app) {
  // The app is laid out by the size of its own screen, not the window, so it also works inside a drawn phone.
  const css = path.join(out, 'app.css'), own = fs.readFileSync(web('app/app.css'), 'utf8');
  const fit = (t) => t.replace(/@media \((min|max)-width: (\d+px)\)/g, '@container phone ($1-width: $2)').replace(/@media \(max-aspect-ratio: 1\/1\)/g, '@container phone (max-aspect-ratio: 1/1)').replace(/(\d)vw\b/g, '$1cqw').replace(/(\d)vh\b/g, '$1cqh');
  fs.writeFileSync(css, fit(fs.readFileSync(css, 'utf8') + own));
}
fs.copyFileSync(web(android ? 'native/index.html' : app ? 'app/index.html' : 'index.html'), path.join(out, 'index.html'));
if (!android) fs.copyFileSync(web(app ? 'app/thumb.png' : 'thumb.png'), path.join(out, 'thumb.png'));
const total = (d) => fs.readdirSync(d, { withFileTypes: true }).reduce((a, e) => a + (e.isDirectory() ? total(path.join(d, e.name)) : fs.statSync(path.join(d, e.name)).size), 0);
console.log(kind, 'built:', path.relative(root, out), Math.round(total(out) / 1e6), 'MB');
