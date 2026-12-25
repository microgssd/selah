import type { Metadata } from 'next';
import { notFound, redirect } from 'next/navigation';
import Reader from '@/components/Reader';
import { getChapter } from '@/lib/bible';
import { BOOK_BY_SLUG } from '@/lib/books';
import { chapterHref, findBook, formatRef, neighbours } from '@/lib/reference';
import { TRANSLATIONS, toTranslation } from '@/lib/translations';

// Every chapter has its own URL (/read/john/3), rendered on request. Nothing is pre-built.

type Params = { book: string; chapter: string };
type Search = { t?: string; v?: string };

const LICENSE: Record<string, string> = {
  kjv: 'Public domain.',
  bsb: 'The Berean Standard Bible has been dedicated to the public domain.',
  web: 'The World English Bible is in the public domain.',
};

function resolve(params: Params) {
  const book = BOOK_BY_SLUG.get(params.book.toLowerCase());
  const chapter = Number(params.chapter);
  return { book, chapter };
}

export async function generateMetadata({ params, searchParams }: { params: Params; searchParams: Search }): Promise<Metadata> {
  const { book, chapter } = resolve(params);
  if (!book) return {};
  const t = toTranslation(searchParams.t);
  return {
    title: `${book.name} ${chapter} (${t.toUpperCase()})`,
    description: `Read ${book.name} chapter ${chapter} in the ${TRANSLATIONS.find((x) => x.id === t)!.name}.`,
    alternates: { canonical: chapterHref(book.id, chapter, t) },
  };
}

export default async function ReadPage({ params, searchParams }: { params: Params; searchParams: Search }) {
  let { book, chapter } = resolve(params);

  // Friendly URLs: /read/jn/3 → /read/john/3
  if (!book) {
    const alt = findBook(params.book.replace(/-/g, ' '));
    if (alt) redirect(`/read/${alt.slug}/${params.chapter}`);
    notFound();
  }
  if (!Number.isInteger(chapter) || chapter < 1 || chapter > book.chapters) notFound();

  const t = toTranslation(searchParams.t);
  const verses = await getChapter(t, book.id, chapter);
  if (!verses.length) notFound();

  const { prev, next } = neighbours(book.id, chapter);
  const focus = Number(searchParams.v) || undefined;

  return (
    <Reader
      bookId={book.id}
      bookName={book.name}
      chapter={chapter}
      translation={t}
      translationName={TRANSLATIONS.find((x) => x.id === t)!.name}
      licenseNote={LICENSE[t]}
      verses={verses}
      focusVerse={focus}
      prev={prev && { href: chapterHref(prev.bookId, prev.chapter, t), label: formatRef(prev.bookId, prev.chapter) }}
      next={next && { href: chapterHref(next.bookId, next.chapter, t), label: formatRef(next.bookId, next.chapter) }}
      hrefFor={Object.fromEntries(TRANSLATIONS.map((x) => [x.id, chapterHref(book!.id, chapter, x.id, focus)]))}
    />
  );
}
