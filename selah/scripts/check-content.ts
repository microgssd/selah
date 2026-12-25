/** npm run check: verifies every Bible reference and the church-year maths. */
import fs from 'node:fs';
import { parseReference } from '../lib/reference';
import { advent, dn, easter, iso, pascha, seasonOf } from '../lib/church-year';
import { DAYS } from '../content/days';
import { OCCASIONS, PRACTICES } from '../content/practices';
import { HOURS } from '../content/prayers';
import { ALL_RAW, QUIZ_CATS, questions } from '../content/quiz';
import { BASICS, BOOK_GUIDE, DAILY, NAMES } from '../content/learn';
import { PLANS } from '../content/plans';
import { STORIES } from '../content/stories';
import { MOODS } from '../lib/playlists';
import { SYMBOLS } from '../components/Symbol';

let bad = 0;
const fail = (m: string) => (bad++, console.log('✗', m));
const eq = (a: unknown, b: unknown, m: string) => a === b || fail(`${m}: got ${a}, expected ${b}`);

const text = (b: number) => JSON.parse(fs.readFileSync(`bible/kjv/${b}.json`, 'utf8')) as [number, string][][];
let n = 0;
function ref(r: string, where: string) {
  n++;
  const p = parseReference(r);
  if (!p) return fail(`${where}: cannot read "${r}"`);
  const last = text(p.book.id)[p.chapter - 1]?.at(-1)?.[0] ?? 0;
  if (!last || (p.verse ?? 1) > last || (p.verseEnd ?? 1) > last || (p.verseEnd && p.verseEnd < p.verse!)) fail(`${where}: ${r} is past the end (last verse ${last})`);
}
DAYS.forEach((d) => d.read.forEach((r) => ref(r, d.slug)));
PRACTICES.forEach((d) => d.read.forEach((r) => ref(r, d.slug)));
OCCASIONS.forEach((d) => d.read.forEach((r) => ref(r, d.slug)));
HOURS.forEach((h) => { [h.open, ...h.psalms, ...h.read].forEach((r) => ref(r, h.id)); eq(h.psalms.length, 7, h.id); eq(h.read.length, 7, h.id); });
ALL_RAW.forEach((q) => { ref(q[3], q[1]); if (new Set(q[2]).size !== 4) fail(`duplicate option: ${q[1]}`); if (!QUIZ_CATS.some((c) => c.id === q[0])) fail(q[0]); });
STORIES.forEach((s) => ref(s.ref, s.slug));
NAMES.forEach((g) => g.items.forEach((x) => ref(x.ref, x.name)));
BASICS.forEach((t) => ref(t.ref, t.id));
DAILY.forEach((r) => ref(r, 'daily'));
PLANS.forEach((p) => p.days.forEach((d) => { if (!d.length) fail(`${p.id} has an empty day`); d.forEach((r) => ref(r, p.id)); }));
eq(BOOK_GUIDE.size, 66, 'book guide'); if ([...BOOK_GUIDE.values()].some((x) => !x)) fail('book guide has a gap');
const yr = PLANS.find((p) => p.id === 'bible-year')!; eq(new Set(yr.days.flat()).size, 1189, 'year plan chapters'); eq(yr.days.length, 365, 'year plan days');
eq(PLANS.find((p) => p.id === 'lent-40')!.days.length, 40, 'lent plan'); eq(PLANS.find((p) => p.id === 'advent')!.days.length, 24, 'advent plan');
[DAYS, PRACTICES, OCCASIONS].forEach((l) => { if (new Set(l.map((x) => x.slug)).size !== l.length) fail('duplicate slug'); l.forEach((x) => { if (!(x.symbol in SYMBOLS)) fail(x.symbol); }); });
MOODS.forEach((m) => { if (!m.verse.href.startsWith('/read/')) fail(m.id); });
for (let s = 0; s < 400; s++) questions(null, s, 5).forEach((q) => { if (q.answer < 0 || ALL_RAW[q.id][2][0] !== q.options[q.answer]) fail('quiz answer'); });

// Published dates.
const E: Record<number, string> = { 2024: '2024-03-31', 2025: '2025-04-20', 2026: '2026-04-05', 2027: '2027-03-28', 2028: '2028-04-16', 2029: '2029-04-01', 2030: '2030-04-21' };
const O: Record<number, string> = { 2024: '2024-05-05', 2025: '2025-04-20', 2026: '2026-04-12', 2027: '2027-05-02', 2028: '2028-04-16', 2029: '2029-04-08', 2030: '2030-04-28' };
for (const y of Object.keys(E).map(Number)) { eq(iso(easter(y)), E[y], `Easter ${y}`); eq(iso(pascha(y)), O[y], `Pascha ${y}`); }
eq(iso(advent(2026)), '2026-11-29', 'Advent 2026'); eq(iso(advent(2027)), '2027-11-28', 'Advent 2027'); eq(iso(advent(2028)), '2028-12-03', 'Advent 2028');
const day = (slug: string, y: number) => iso(DAYS.find((d) => d.slug === slug)!.date(y));
eq(day('thanksgiving', 2026), '2026-11-26', 'Thanksgiving'); eq(day('ash-wednesday', 2027), '2027-02-10', 'Ash Wednesday'); eq(day('annunciation', 2027), '2027-04-05', 'Annunciation 2027');
eq(day('mothers-day', 2027), '2027-05-09', 'Mother’s Day'); eq(day('fathers-day', 2027), '2027-06-20', 'Father’s Day'); eq(day('mlk-day', 2027), '2027-01-18', 'MLK Day'); eq(day('baptism-of-the-lord', 2027), '2027-01-10', 'Baptism of the Lord');
for (let d = dn(2024, 1, 1); d < dn(2040, 1, 1); d++) { const s = seasonOf(d); if (!s?.line || s.line.includes('undefined')) { fail(`season ${iso(d)}: ${s?.line}`); break; } }
console.log(iso(dn(2026, 12, 22)), seasonOf(dn(2026, 12, 22)).line, '|', seasonOf(dn(2026, 12, 27)).line, '|', seasonOf(dn(2027, 2, 12)).line, '|', seasonOf(dn(2027, 3, 16)).line);
console.log(bad ? `${bad} problems` : `All good: ${n} references, ${DAYS.length} days, ${ALL_RAW.length} questions, ${STORIES.length} stories.`);
process.exit(bad ? 1 : 0);
