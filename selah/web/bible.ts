/** The Bible text, read from the data files beside the page. Each file is one array with a chapter per line. */
import { formatRef, parseReference } from '@/lib/reference';
import type { TranslationId } from '@/lib/translations';
import { PARTS } from './parts';

export type Verse = { v: number; text: string };
export type SearchHit = { b: number; c: number; v: number; text: string };
type Row = { b: number; c: number; v: [number, string][] };

const files = new Map<string, Promise<Row[]>>();
function load(t: TranslationId, part: number): Promise<Row[]> {
  const k = `${t}-${part}`;
  let p = files.get(k);
  if (!p) {
    p = fetch(`bible/${k}.json`).then((r) => { if (!r.ok) throw new Error('bible ' + r.status); return r.json() as Promise<Row[]>; });
    p.catch(() => files.delete(k));
    files.set(k, p);
  }
  return p;
}
const partOf = (b: number) => PARTS.findIndex(([a, z]) => b >= a && b <= z) + 1;

export async function getChapter(t: TranslationId, b: number, c: number): Promise<Verse[]> {
  const rows = await load(t, partOf(b));
  return (rows.find((r) => r.b === b && r.c === c)?.v ?? []).map(([v, text]) => ({ v, text }));
}
export async function getVerse(t: TranslationId, b: number, c: number, v: number) {
  return (await getChapter(t, b, c)).find((x) => x.v === v)?.text ?? null;
}
export async function getPassage(t: TranslationId, input: string) {
  const r = parseReference(input);
  if (!r) return null;
  const from = r.verse ?? 1, to = r.verse ? (r.verseEnd ?? r.verse) : 999;
  const verses = (await getChapter(t, r.book.id, r.chapter)).filter((x) => x.v >= from && x.v <= to);
  return verses.length ? { label: formatRef(r.book.id, r.chapter, r.verse, r.verseEnd), verses } : null;
}
export async function searchVerses(t: TranslationId, q: string, limit = 40): Promise<SearchHit[]> {
  const query = q.trim().slice(0, 120);
  if (query.length < 2) return [];
  const norm = (s: string) => s.toLowerCase().replace(/[’‘]/g, "'");
  const phrase = /^["“](.+)["”]$/.exec(query)?.[1];
  const esc = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const words = phrase ? [norm(phrase)] : norm(query).split(/\s+/).filter((w) => w.length > 1).slice(0, 8);
  if (!words.length) return [];
  const starts = words.map((w) => new RegExp(`\\b${esc(w)}`)), whole = words.map((w) => new RegExp(`\\b${esc(w)}\\b`)), all = norm(query);
  const hits: (SearchHit & { s: number })[] = [];
  const parts = await Promise.all(PARTS.map((_, i) => load(t, i + 1)));
  for (const rows of parts) for (const r of rows) for (const [v, text] of r.v) {
    const n = norm(text);
    if (!starts.every((x) => x.test(n))) continue;
    hits.push({ b: r.b, c: r.c, v, text, s: whole.filter((x) => x.test(n)).length * 2 + (n.includes(all) ? 4 : 0) });
  }
  return hits.sort((a, b) => b.s - a.s || a.b - b.b || a.c - b.c || a.v - b.v).slice(0, limit).map(({ s: _s, ...h }) => h);
}
