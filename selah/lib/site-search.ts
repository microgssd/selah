import { DAYS } from '@/content/days';
import { OCCASIONS, PRACTICES } from '@/content/practices';
import { PRAYERS } from '@/content/prayers';
import { STORIES } from '@/content/stories';
import { searchVerses } from './bible';
import { MENU } from './menu';
import { chapterHref, formatRef, parseReference } from './reference';
import type { TranslationId } from './translations';

const PAGES = [
  ...MENU.flatMap((g) => g.items.map((x) => ({ kind: 'Section', name: x.name, text: x.line, href: x.href }))),
  ...DAYS.map((x) => ({ kind: 'Holy day', name: x.name, text: x.short, href: `/days/${x.slug}` })),
  ...PRACTICES.map((x) => ({ kind: 'Practice', name: x.name, text: x.short, href: `/practices/${x.slug}` })),
  ...OCCASIONS.map((x) => ({ kind: 'Occasion', name: x.name, text: x.short, href: `/occasions/${x.slug}` })),
  ...PRAYERS.map((x) => ({ kind: 'Prayer', name: x.name, text: x.from, href: `/prayers/${x.slug}` })),
  ...STORIES.map((x) => ({ kind: 'Story', name: x.title, text: x.short, href: `/stories/${x.slug}` })),
];

/** Finds a reference, matching pages of the site, and verses. */
export async function siteSearch(q: string, t: TranslationId) {
  if (!q) return { reference: null, pages: [], results: [] };

  const ref = parseReference(q);
  const reference = ref
    ? { label: formatRef(ref.book.id, ref.chapter, ref.verse, ref.verseEnd), href: chapterHref(ref.book.id, ref.chapter, t, ref.verse) }
    : null;
  const words = q.toLowerCase().replace(/["“”]/g, '').split(/\s+/).filter(Boolean);
  const pages = ref && !ref.bookOnly ? [] : PAGES.filter((p) => words.every((w) => p.name.toLowerCase().replace(/’/g, "'").includes(w))).slice(0, 5);

  try {
    // A bare book name ("job", "mark") is also a normal word, so search it too.
    const hits = ref && !ref.bookOnly ? [] : await searchVerses(t, q);
    return { reference, pages, results: hits.map((h) => ({ ref: formatRef(h.b, h.c, h.v), href: chapterHref(h.b, h.c, t, h.v), text: h.text })) };
  } catch (err) {
    console.error('search failed', err);
    return { reference, pages, results: [], error: 'Search is unavailable right now.' };
  }
}
