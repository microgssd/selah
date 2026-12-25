/** npm run clips: measures every recording in /media and writes content/clips.json (seconds). Run it after adding or replacing a recording. */
import fs from 'node:fs';
const dir = new URL('../media/', import.meta.url), out = {};
for (const f of fs.readdirSync(dir).filter((x) => x.endsWith('.mp3') && !x.includes('.tmp')).sort()) {
  const b = fs.readFileSync(new URL(f, dir)), kbps = [0, 8, 16, 24, 32, 40, 48, 56, 64, 80, 96, 112, 128, 144, 160][b[2] >> 4]; // constant rate, MPEG-2 layer 3
  out[f.slice(0, -4)] = Math.round((b.length * 8) / (kbps * 100)) / 10;
}
fs.writeFileSync(new URL('../content/clips.json', import.meta.url), JSON.stringify(out, null, 0).replace(/,/g, ',\n') + '\n');
console.log(Object.keys(out).length, 'recordings,', Math.round(Object.values(out).reduce((a, x) => a + x, 0) / 60), 'minutes');
