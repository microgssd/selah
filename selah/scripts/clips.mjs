/** npm run clips: measures every recording in /media and writes content/clips.json (seconds). Run it after adding or replacing a recording. */
import fs from 'node:fs';
const out = {};
// Constant-rate MP3: the length follows from the size. The second byte says which table the rate is in.
const RATE = { 1: [0, 32, 40, 48, 56, 64, 80, 96, 112, 128, 160, 192, 224, 256, 320], 0: [0, 8, 16, 24, 32, 40, 48, 56, 64, 80, 96, 112, 128, 144, 160] };
for (const v of ['anna', 'thomas']) {
  const dir = new URL(`../media/${v}/`, import.meta.url);
  out[v] = {};
  for (const f of fs.readdirSync(dir).filter((x) => x.endsWith('.mp3') && !x.includes('.tmp')).sort()) {
    const b = fs.readFileSync(new URL(f, dir));
    out[v][f.slice(0, -4)] = Math.round((b.length * 8) / (RATE[(b[1] >> 3) & 1][b[2] >> 4] * 100)) / 10;
  }
  console.log(v, Object.keys(out[v]).length, 'recordings,', Math.round(Object.values(out[v]).reduce((a, x) => a + x, 0) / 60), 'minutes');
}
fs.writeFileSync(new URL('../content/clips.json', import.meta.url), JSON.stringify(out, null, 0).replace(/,/g, ',\n') + '\n');
