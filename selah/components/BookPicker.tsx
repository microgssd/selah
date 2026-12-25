'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { BOOKS, BOOK_BY_ID } from '@/lib/books';
import { chapterHref } from '@/lib/reference';
import { CloseIcon } from './icons';

export default function BookPicker({
  open,
  onClose,
  currentBook,
  currentChapter,
  translation,
}: {
  open: boolean;
  onClose: () => void;
  currentBook: number;
  currentChapter: number;
  translation: string;
}) {
  const [book, setBook] = useState<number | null>(null);

  useEffect(() => {
    if (!open) return;
    setBook(null);
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  if (!open) return null;
  const picked = book ? BOOK_BY_ID.get(book)! : null;

  return (
    <div className="overlay" onClick={onClose}>
      <div className="sheet" role="dialog" aria-modal="true" aria-label="Choose a book and chapter" onClick={(e) => e.stopPropagation()}>
        <div className="sheet-head">
          {picked ? (
            <button className="back-link" type="button" onClick={() => setBook(null)}>← All books</button>
          ) : (
            <h2>Books of the Bible</h2>
          )}
          <button className="icon-btn" type="button" onClick={onClose} aria-label="Close"><CloseIcon /></button>
        </div>

        {picked ? (
          <>
            <h2 style={{ margin: '0 0 14px', fontFamily: 'var(--serif-display)', fontSize: 34, fontWeight: 600 }}>{picked.name}</h2>
            <div className="chapter-grid">
              {Array.from({ length: picked.chapters }, (_, i) => i + 1).map((c) => (
                <Link
                  key={c}
                  href={chapterHref(picked.id, c, translation)}
                  onClick={onClose}
                  aria-current={picked.id === currentBook && c === currentChapter ? 'page' : undefined}
                >
                  {c}
                </Link>
              ))}
            </div>
          </>
        ) : (
          (['OT', 'NT'] as const).map((t) => (
            <section key={t}>
              <h3>{t === 'OT' ? 'Old Testament' : 'New Testament'}</h3>
              <div className="book-grid">
                {BOOKS.filter((b) => b.testament === t).map((b) => (
                  <button key={b.id} type="button" onClick={() => setBook(b.id)} aria-current={b.id === currentBook ? 'true' : undefined}>
                    {b.name}
                  </button>
                ))}
              </div>
            </section>
          ))
        )}
      </div>
    </div>
  );
}
