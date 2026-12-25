/** Everything written on Selah, in a form Selah AI can search in about a millisecond. Members' texts are described, never quoted. */
import { HELP } from '@/content/ai';
import { DAYS, daysBetween, nextDate } from '@/content/days';
import { JOURNEYS } from '@/content/journeys';
import { BASICS, NAMES } from '@/content/learn';
import { AI_FREE, AI_PLUS, COMPARE, MEMBER_PLANS, money, TRIAL_DAYS } from '@/content/membership';
import { PLANS } from '@/content/plans';
import { OCCASIONS, PRACTICES } from '@/content/practices';
import { HOURS, PRAYERS } from '@/content/prayers';
import { PRINTABLES } from '@/content/printables';
import { SLEEPS } from '@/content/sleep';
import { STORIES } from '@/content/stories';
import { fmt, iso, seasonOf, type Day } from './church-year';
import { MENU } from './menu';

export type Doc = { kind: string; title: string; href: string; text: string };
/** Every sentence inside a content record, whatever its shape. */
const words = (x: unknown): string => (typeof x === 'string' ? (/^[<#]|^M[\d ]/.test(x) ? '' : x) : Array.isArray(x) ? x.map(words).filter(Boolean).join(' ') : x && typeof x === 'object' ? Object.entries(x).filter(([k]) => !['slug', 'symbol', 'id', 'href', 'art', 'sky', 'colour'].includes(k)).map(([, v]) => words(v)).filter(Boolean).join(' ') : '');

let docs: Doc[] | null = null;
export function library(): Doc[] {
  return (docs ??= [
    { kind: 'Selah Plus', title: 'Selah Plus plans, price and free trial', href: '/membership', text: `Selah Plus costs ${MEMBER_PLANS.map((p) => `${money(p.price)} a ${p.per} (${p.name}: ${p.line})`).join(', ')}. It is free for ${TRIAL_DAYS} days first. Selah AI answers ${AI_FREE} questions a day for free and ${AI_PLUS} for members. ${COMPARE.map((c) => `${c.what}: free visitors get ${c.free.toLowerCase()}, members get ${c.plus.toLowerCase()}.`).join(' ')}` },
    ...HELP.map((h) => ({ kind: 'Using Selah', ...h })),
    ...PRAYERS.map((x) => ({ kind: 'Prayer', title: x.name, href: `/prayers/${x.slug}`, text: `${x.group}. ${x.text.join(' ')} ${x.about} From: ${x.from}.` })),
    ...HOURS.map((x) => ({ kind: 'Prayer time', title: x.name, href: `/prayer/${x.id}`, text: words(x) })),
    ...DAYS.map((x) => ({ kind: 'Holy day', title: x.name, href: `/days/${x.slug}`, text: `${x.when}. ${x.short} ${words(x.about)} How to keep it: ${words(x.keep)} Readings: ${x.read.join(', ')}. ${x.who ?? ''}` })),
    ...STORIES.map((x) => ({ kind: 'Bible story', title: x.title, href: `/stories/${x.slug}`, text: `${x.ref}. ${x.short} ${x.text.join(' ')} ${x.think}` })),
    ...PRACTICES.map((x) => ({ kind: 'Practice', title: x.name, href: `/practices/${x.slug}`, text: words(x) })),
    ...OCCASIONS.map((x) => ({ kind: 'Life occasion', title: x.name, href: `/occasions/${x.slug}`, text: words(x) })),
    ...PLANS.map((x) => ({ kind: 'Reading plan', title: x.name, href: `/plans/${x.id}`, text: `${x.short} ${x.days.length} days. Begins with ${x.days[0].join(', ')}.` })),
    ...JOURNEYS.map((x) => ({ kind: 'Guided journey', title: x.name, href: `/journeys/${x.id}`, text: `${x.short} ${x.about} ${x.days} days with audio, the first ${x.free} free. Days: ${x.titles.join('; ')}.` })),
    { kind: 'Sleep', title: 'Sleep stories and night psalms', href: '/sleep', text: SLEEPS.map((x) => `${x.name}: ${x.line}`).join(' ') },
    ...BASICS.map((x) => ({ kind: 'The basics', title: x.name, href: '/basics', text: words(x) })),
    ...NAMES.flatMap((g) => g.items.map((x) => ({ kind: 'Name of God', title: x.name, href: '/names', text: `${x.lang}. ${x.means}. ${x.ref}. ${x.note}` }))),
    { kind: 'Printables', title: 'Printables', href: '/printables', text: words(PRINTABLES) },
  ]);
}

const STOP = new Set('a an and are as at be but by can did do does for from give had has have he her his how i if in into is it its me my of on or our please she should so tell than that the their them there these they this to us was we were what when where which who why will with would you your about any am some mean means tell know help need want like give make get got one good best way much many more find something really being been just there explain say says bible selah god verse verses chapter'.split(' '));
const stem = (w: string) => w.replace(/(ies)$/, 'y').replace(/(ing|ed|es|s|ly)$/, (x) => (w.length - x.length > 2 ? '' : x));
const cut = (s: string) => s.toLowerCase().replace(/[’']s\b/g, '').normalize('NFD').replace(/[^a-z0-9 ]+/g, ' ').split(' ').filter((w) => w.length > 1 && !STOP.has(w)).map(stem);

type Row = { d: Doc; tf: Map<string, number>; n: number; title: Set<string>; name: string[] };
let index: { rows: Row[]; df: Map<string, number>; avg: number } | null = null;
function build() {
  const df = new Map<string, number>();
  const rows = library().map((d) => {
    const tf = new Map<string, number>(), all = cut(`${d.kind} ${d.text}`), title = new Set(cut(d.title)), slug = cut(d.href.split('/').at(-1)!.replace(/-/g, ' '));
    for (const w of slug) if (d.href.split('/').length > 2) title.add(w);
    for (const w of [...all, ...title]) tf.set(w, (tf.get(w) ?? 0) + 1);
    for (const w of tf.keys()) df.set(w, (df.get(w) ?? 0) + 1);
    return { d, tf, n: all.length, title, name: cut(d.title) };
  });
  return { rows, df, avg: rows.reduce((a, r) => a + r.n, 0) / rows.length };
}
/** Words people use for things that Selah calls something else. */
const ALSO: Record<string, string> = { pay: 'price members membership', cost: 'price', cheap: 'price', subscription: 'membership plus', subscribe: 'membership plus', died: 'grief', death: 'grief', dead: 'grief', funeral: 'grief', lost: 'grief', worried: 'anxious', worry: 'anxious', stress: 'anxious', scared: 'anxious', panic: 'anxious', insomnia: 'sleep', baby: 'birth', ill: 'sick', sick: 'ill', cancer: 'ill', eucharist: 'communion', password: 'signing code', login: 'signing', phone: 'app', apk: 'android app' };
/** The pages of Selah that best match a question (BM25, with extra weight for the title). */
export function findInSelah(q: string, limit = 4): (Doc & { score: number })[] {
  const { rows, df, avg } = (index ??= build()), ws = [...new Set(cut(q + ' ' + q.toLowerCase().split(/[^a-z]+/).map((w) => ALSO[w] ?? '').join(' ')))];
  if (!ws.length) return [];
  return rows
    .map((r) => {
      let s = 0;
      for (const w of ws) {
        const f = r.tf.get(w);
        if (!f) continue;
        const idf = Math.log(1 + (rows.length - df.get(w)! + 0.5) / (df.get(w)! + 0.5));
        s += idf * ((f * 2.2) / (f + 1.2 * (0.25 + (0.75 * r.n) / avg)) + (r.title.has(w) ? 2.5 : 0));
      }
      // A page whose whole name is in the question is almost always the one meant.
      if (r.name.length && r.name.every((w) => ws.includes(w))) s += 5;
      return { ...r.d, score: s };
    })
    .filter((x) => x.score > 3)
    .sort((a, b) => b.score - a.score)
    .slice(0, limit);
}
/** A short map of the site for the instructions, so Selah AI can point people to the right page. */
export const siteMap = () => [...MENU.flatMap((g) => g.items.map((x) => `${x.name} (${x.href}): ${x.line}`))].join('\n');

const long = (n: Day) => fmt(n, { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' });
/** What Selah AI is told about today. */
export function todayLine(t: Day): string {
  const s = seasonOf(t);
  const soon = daysBetween(t, t + 60).filter((x) => x.day.major || x.n - t < 14).slice(0, 8);
  return `Today is ${long(t)} (${iso(t)}). ${s.line}. Coming in the Christian year: ${soon.map((x) => `${x.day.name}, ${x.n === t ? 'today' : long(x.n)}`).join('; ')}.`;
}
/** The next date of any holy day named in a question. */
export function datesFor(q: string, t: Day): string {
  const ws = new Set(cut(q));
  return DAYS.filter((d) => { const n = cut(d.name).filter((w) => w !== 'day'); return n.length && n.every((w) => ws.has(w)); }).slice(0, 4).map((d) => `${d.name} is next on ${long(nextDate(d, t))}.`).join(' ');
}
