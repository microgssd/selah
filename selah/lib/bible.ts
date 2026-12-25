import 'server-only';
import fs from 'node:fs';
import path from 'node:path';
import { BOOKS } from './books';
import { getDb } from './db';
import { formatRef, parseReference } from './reference';
import type { TranslationId } from './translations';

export type Verse = { v: number; text: string };
export type SearchHit = { b: number; c: number; v: number; text: string };
type VerseDoc = { _id: string; t: string; b: number; c: number; v: number; text: string };
type Chapters = [number, string][][];

/**
 * The Bible text ships with the site (./bible), so reading and search need no database.
 * Set BIBLE_SOURCE=mongodb to read from the collections made by `npm run data:import` instead.
 */
const useMongo = () => process.env.BIBLE_SOURCE === 'mongodb' && !!process.env.MONGODB_URI;

const cache = new Map<string, Chapters>();
function book(t: TranslationId, b: number): Chapters {
  const k = `${t}/${b}`;
  let x = cache.get(k);
  if (!x) {
    x = JSON.parse(fs.readFileSync(path.join(process.cwd(), 'bible', t, `${b}.json`), 'utf8')) as Chapters;
    cache.set(k, x);
  }
  return x;
}

export async function getChapter(t: TranslationId, b: number, c: number): Promise<Verse[]> {
  if (useMongo()) {
    const db = await getDb();
    return db.collection<VerseDoc>('verses').find({ t, b, c }, { projection: { _id: 0, v: 1, text: 1 } }).sort({ v: 1 }).toArray();
  }
  return (book(t, b)[c - 1] ?? []).map(([v, text]) => ({ v, text }));
}

export async function getVerse(t: TranslationId, b: number, c: number, v: number): Promise<string | null> {
  return (await getChapter(t, b, c)).find((x) => x.v === v)?.text ?? null;
}

/** The verses of a reference such as "Psalm 95:1-7" or "Psalm 23". */
export async function getPassage(t: TranslationId, input: string) {
  const r = parseReference(input);
  if (!r) return null;
  const all = await getChapter(t, r.book.id, r.chapter);
  const from = r.verse ?? 1, to = r.verse ? (r.verseEnd ?? r.verse) : 999;
  const verses = all.filter((x) => x.v >= from && x.v <= to);
  return verses.length ? { label: formatRef(r.book.id, r.chapter, r.verse, r.verseEnd), verses } : null;
}

/** Keyword search in one translation. "Quoted text" matches the exact phrase. */
export async function searchVerses(t: TranslationId, q: string, limit = 40): Promise<SearchHit[]> {
  const query = q.trim().slice(0, 120);
  if (query.length < 2) return [];
  if (useMongo()) {
    const db = await getDb();
    return db
      .collection<VerseDoc>('verses')
      .find({ t, $text: { $search: query } }, { projection: { _id: 0, b: 1, c: 1, v: 1, text: 1, score: { $meta: 'textScore' } } })
      .sort({ score: { $meta: 'textScore' }, b: 1, c: 1, v: 1 })
      .limit(limit)
      .toArray();
  }
  const norm = (s: string) => s.toLowerCase().replace(/[’‘]/g, "'");
  const phrase = /^["“](.+)["”]$/.exec(query)?.[1];
  const esc = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const words = phrase ? [norm(phrase)] : norm(query).split(/\s+/).filter((w) => w.length > 1).slice(0, 8);
  if (!words.length) return [];
  const starts = words.map((w) => new RegExp(`\\b${esc(w)}`));
  const whole = words.map((w) => new RegExp(`\\b${esc(w)}\\b`));
  const all = norm(query);
  const hits: (SearchHit & { s: number })[] = [];
  for (const bk of BOOKS)
    book(t, bk.id).forEach((ch, ci) =>
      ch.forEach(([v, text]) => {
        const n = norm(text);
        if (!starts.every((r) => r.test(n))) return;
        const s = whole.filter((r) => r.test(n)).length * 2 + (n.includes(all) ? 4 : 0);
        hits.push({ b: bk.id, c: ci + 1, v, text, s });
      }),
    );
  return hits.sort((a, b) => b.s - a.s || a.b - b.b || a.c - b.c || a.v - b.v).slice(0, limit).map(({ s: _s, ...h }) => h);
}
