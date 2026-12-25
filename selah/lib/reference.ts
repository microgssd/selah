import { BOOKS, BOOK_BY_ID, type Book } from './books';

/** Lookup table: every name, slug, OSIS code and alias (with and without spaces) → book. */
const LOOKUP = new Map<string, Book>();
for (const b of BOOKS) {
  for (const key of [b.name, b.slug, b.osis, ...b.aliases]) {
    const k = key.toLowerCase();
    LOOKUP.set(k, b);
    LOOKUP.set(k.replace(/[\s-]/g, ''), b);
  }
}

export function findBook(input: string): Book | undefined {
  const k = input.toLowerCase().replace(/\./g, '').replace(/\s+/g, ' ').trim();
  const exact = LOOKUP.get(k) ?? LOOKUP.get(k.replace(/[\s-]/g, ''));
  if (exact) return exact;
  // Unique prefix, e.g. "philip" → Philippians, "lev" → Leviticus.
  const compact = k.replace(/[\s-]/g, '');
  if (compact.length < 3) return undefined;
  const hits = BOOKS.filter((b) => b.name.toLowerCase().replace(/\s/g, '').startsWith(compact));
  return hits.length === 1 ? hits[0] : undefined;
}

/** `bookOnly` is true for input like "job" or "mark" that could also be a search word. */
export type Reference = { book: Book; chapter: number; verse?: number; verseEnd?: number; bookOnly: boolean };

/**
 * Parses "John 3:16", "jn 3", "1 cor 13:4-7", "Psalm 23", "rev 21:4".
 * Returns undefined when the text isn't a Bible reference (then it's a keyword search).
 */
export function parseReference(input: string): Reference | undefined {
  const m = input
    .trim()
    .match(/^([1-3]?\s*[a-zA-Z][a-zA-Z .-]*?)\.?\s*(\d{1,3})?(?:\s*[:.]\s*(\d{1,3})(?:\s*[-–]\s*(\d{1,3}))?)?$/);
  if (!m) return undefined;
  const book = findBook(m[1]);
  if (!book) return undefined;
  // Single-chapter books: "Jude 3" / "3 John 4" mean verse 3 / 4.
  if (book.chapters === 1 && m[2] && !m[3]) {
    return { book, chapter: 1, verse: Number(m[2]), bookOnly: false };
  }
  const chapter = m[2] ? Number(m[2]) : 1;
  if (chapter < 1 || chapter > book.chapters) return undefined;
  const verse = m[3] ? Number(m[3]) : undefined;
  const verseEnd = m[4] ? Number(m[4]) : undefined;
  return { book, chapter, verse, verseEnd, bookOnly: !m[2] };
}

export function chapterHref(bookId: number, chapter: number, t?: string, verse?: number): string {
  const b = BOOK_BY_ID.get(bookId)!;
  const params = new URLSearchParams();
  if (t && t !== 'kjv') params.set('t', t);
  if (verse) params.set('v', String(verse));
  const qs = params.toString();
  return `/read/${b.slug}/${chapter}${qs ? `?${qs}` : ''}`;
}

/** Previous / next chapter across book boundaries (Malachi 4 → Matthew 1). */
export function neighbours(bookId: number, chapter: number) {
  const idx = BOOKS.findIndex((b) => b.id === bookId);
  const book = BOOKS[idx];
  const prev =
    chapter > 1
      ? { bookId, chapter: chapter - 1 }
      : idx > 0
        ? { bookId: BOOKS[idx - 1].id, chapter: BOOKS[idx - 1].chapters }
        : undefined;
  const next =
    chapter < book.chapters
      ? { bookId, chapter: chapter + 1 }
      : idx < BOOKS.length - 1
        ? { bookId: BOOKS[idx + 1].id, chapter: 1 }
        : undefined;
  return { prev, next };
}

/** Removes quotation marks left open or closed when one verse is lifted out of a speech. */
export function tidyQuote(s: string): string {
  const opens = (s.match(/“/g) ?? []).length, closes = (s.match(/”/g) ?? []).length;
  if (closes > opens) s = s.replace(/”(?=[^”]*$)/, '');
  if (opens > closes) s = s.replace(/“/, '');
  const a = (s.match(/(^|[\s“])‘/g) ?? []).length, b = (s.match(/’($|[\s”])/g) ?? []).length;
  if (b > a && /’$/.test(s)) s = s.slice(0, -1);
  if (a > b) s = s.replace(/(^|[\s“])‘/, '$1');
  return s.trim();
}

export function formatRef(bookId: number, chapter: number, verse?: number, verseEnd?: number) {
  const b = BOOK_BY_ID.get(bookId)!;
  const name = b.name === 'Psalms' ? 'Psalm' : b.name; // "Psalm 23", "Psalm 23:1"
  if (!verse) return `${name} ${chapter}`;
  return `${name} ${chapter}:${verse}${verseEnd && verseEnd !== verse ? `–${verseEnd}` : ''}`;
}
