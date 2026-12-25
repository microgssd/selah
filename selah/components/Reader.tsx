'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useCallback, useEffect, useRef, useState } from 'react';
import { carry } from '@/lib/carry';
import { iso, today } from '@/lib/church-year';
import { setItem, useItem } from '@/lib/store';
import { AppStrip } from './AppAd';
import { here, shareUrl } from '@/lib/platform';
import { tidyQuote } from '@/lib/reference';
import { TRANSLATIONS } from '@/lib/translations';
import AccountButton from './AccountButton';
import BookPicker from './BookPicker';
import Mark from './Mark';
import SearchPalette from './SearchPalette';
import { ThemeButton } from './SiteHeader';
import SiteMenu from './SiteMenu';
import Speak from './Speak';
import VerseImageButton from './VerseImage';
import { ChevronDown, ChevronLeft, ChevronRight, MenuIcon, SearchIcon, TextSizeIcon } from './icons';

type Props = {
  bookId: number;
  bookName: string;
  chapter: number;
  translation: string;
  translationName: string;
  licenseNote: string;
  verses: { v: number; text: string }[];
  focusVerse?: number;
  prev?: { href: string; label: string };
  next?: { href: string; label: string };
  hrefFor: Record<string, string>; // same chapter in each translation
};

const SIZES = [17, 18, 20, 22, 24, 27];

export default function Reader(p: Props) {
  const router = useRouter();
  const [pickerOpen, setPickerOpen] = useState(false);
  const [selected, setSelected] = useState<number[]>([]);
  const [layout, setLayout] = useState<'flow' | 'lines'>('flow');
  const [size, setSize] = useState(20);
  const [toast, setToast] = useState<string | null>(null);
  const [highlights, setHighlights] = useItem<number[]>(`hl:${p.bookId}.${p.chapter}`, []);
  const [notes, setNotes] = useItem<Record<string, string>>(`note:${p.bookId}.${p.chapter}`, {});
  const [noting, setNoting] = useState(false);
  const [speaking, setSpeaking] = useState<number | null>(null);
  const touch = useRef<{ x: number; y: number } | null>(null);

  // Load saved reading preferences; remember the last chapter read.
  useEffect(() => {
    try {
      const s = JSON.parse(localStorage.getItem('selah:prefs') || '{}');
      if (s.layout) setLayout(s.layout);
      if (s.size) setSize(s.size);
      localStorage.setItem(
        'selah:last',
        JSON.stringify({ href: here(), label: `${p.bookName} ${p.chapter}` }),
      );
    } catch {}
  }, [p.bookName, p.chapter]);

  useEffect(() => {
    document.documentElement.style.setProperty('--reader-size', `${size}px`);
    try {
      localStorage.setItem('selah:prefs', JSON.stringify({ layout, size }));
    } catch {}
  }, [layout, size]);

  // Reaching the end of a chapter counts it as read.
  const end = useRef<HTMLParagraphElement>(null);
  useEffect(() => {
    if (!end.current) return;
    const t0 = Date.now();
    const io = new IntersectionObserver((es) => { if (es.some((e) => e.isIntersecting)) { const left = 6000 - (Date.now() - t0); timer = setTimeout(() => setItem(`read:${p.bookId}.${p.chapter}`, iso(today())), Math.max(0, left)); io.disconnect(); } });
    let timer: ReturnType<typeof setTimeout>;
    io.observe(end.current);
    return () => { io.disconnect(); clearTimeout(timer); };
  }, [p.bookId, p.chapter]);

  // Keep the verse being read aloud in view.
  useEffect(() => {
    if (speaking !== null) document.getElementById(`v${p.verses[speaking]?.v}`)?.scrollIntoView({ block: 'center', behavior: 'smooth' });
  }, [speaking, p.verses]);

  // Jump to ?v= verse.
  useEffect(() => {
    setSelected([]);
    if (!p.focusVerse) {
      window.scrollTo({ top: 0 });
      return;
    }
    const el = document.getElementById(`v${p.focusVerse}`);
    if (el) {
      el.scrollIntoView({ block: 'center' });
      el.classList.remove('flash');
      void el.offsetWidth;
      el.classList.add('flash');
    }
  }, [p.focusVerse, p.bookId, p.chapter, p.translation]);

  // Back returns to the page the reader came from, or to the list of books.
  const [from, setFrom] = useState('/read');
  const [menu, setMenu] = useState(false);
  useEffect(() => { try { setFrom(sessionStorage.getItem('selah:from') || '/read'); } catch {} }, []);

  // ← → between chapters on desktop.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.target as HTMLElement)?.closest('input, textarea, [contenteditable], [role=dialog]')) return;
      if (e.key === 'ArrowLeft' && p.prev) router.push(p.prev.href);
      if (e.key === 'ArrowRight' && p.next) router.push(p.next.href);
      if (e.key === 'Escape') setSelected([]);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [p.prev, p.next, router]);

  const flash = useCallback((msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(null), 1800);
  }, []);

  const toggleVerse = (v: number) =>
    setSelected((s) => (s.includes(v) ? s.filter((x) => x !== v) : [...s, v].sort((a, b) => a - b)));

  const selectionRef = () => {
    if (!selected.length) return '';
    const ranges: string[] = [];
    let start = selected[0];
    let prev = start;
    for (const v of [...selected.slice(1), Infinity]) {
      if (v !== prev + 1) {
        ranges.push(start === prev ? `${start}` : `${start}–${prev}`);
        start = v;
      }
      prev = v;
    }
    const name = p.bookName === 'Psalms' ? 'Psalm' : p.bookName;
    return `${name} ${p.chapter}:${ranges.join(', ')}`;
  };

  const copy = async () => {
    const text = p.verses.filter((x) => selected.includes(x.v)).map((x) => x.text).join(' ');
    const out = `“${text}”\n— ${selectionRef()} (${p.translation.toUpperCase()})`;
    try {
      await navigator.clipboard.writeText(out);
      flash('Copied');
    } catch {
      flash('Copy failed');
    }
  };

  const allHighlighted = selected.length > 0 && selected.every((v) => highlights.includes(v));

  const toggleHighlight = () => {
    const on = !allHighlighted;
    setHighlights(on ? Array.from(new Set([...highlights, ...selected])) : highlights.filter((v) => !selected.includes(v)));
    setSelected([]);
    flash(on ? 'Highlighted' : 'Highlight removed');
  };
  const chosen = () => p.verses.filter((x) => selected.includes(x.v)).map((x) => x.text).join(' ');

  const share = async () => {
    const url = shareUrl(`${p.hrefFor[p.translation].split('?')[0]}?${new URLSearchParams({ ...(p.translation !== 'kjv' ? { t: p.translation } : {}), v: String(selected[0]) })}`);
    const text = p.verses.filter((x) => selected.includes(x.v)).map((x) => x.text).join(' ');
    try {
      if (navigator.share) await navigator.share({ title: selectionRef(), text: `“${text}” — ${selectionRef()}`, url });
      else {
        await navigator.clipboard.writeText(url);
        flash('Link copied');
      }
    } catch {}
  };

  return (
    <>
      <AppStrip />
      <header className="reader-bar">
        <div className="reader-bar-inner">
          <Link href={from} className="hbtn back" aria-label="Back"><ChevronLeft /><span>Back</span></Link>
          <Link href="/" className="logo" aria-label="Selah home">
            <Mark size={34} />
            <span>Selah</span>
          </Link>
          <button className="chip" type="button" onClick={() => setPickerOpen(true)} aria-haspopup="dialog">
            <span className="chip-label">{p.bookName} {p.chapter}</span>
            <ChevronDown />
          </button>
          <div className="grow" />
          <nav className="seg" aria-label="Translation">
            {TRANSLATIONS.map((t) => (
              <Link key={t.id} href={p.hrefFor[t.id]} aria-current={t.id === p.translation ? 'true' : undefined} title={t.name}>
                {t.short}
              </Link>
            ))}
          </nav>
          <div className="seg hide-sm" role="group" aria-label="Text layout">
            <button type="button" aria-pressed={layout === 'flow'} onClick={() => setLayout('flow')}>¶</button>
            <button type="button" aria-pressed={layout === 'lines'} onClick={() => setLayout('lines')}>1 2 3</button>
          </div>
          <button
            className="icon-btn hide-sm"
            type="button"
            aria-label="Change text size"
            title="Text size"
            onClick={() => setSize((s) => SIZES[(SIZES.indexOf(s) + 1) % SIZES.length] ?? 20)}
          >
            <TextSizeIcon />
          </button>
          <button className="icon-btn hide-sm" type="button" aria-label="Search" onClick={() => window.dispatchEvent(new Event('selah:search'))}>
            <SearchIcon />
          </button>
          <span className="hide-sm"><ThemeButton /></span>
          <span className="hide-sm"><AccountButton compact /></span>
          <button className="hbtn menu-btn" type="button" aria-label="Menu" aria-haspopup="dialog" onClick={() => setMenu(true)}><MenuIcon /></button>
        </div>
      </header>

      <main
        id="main"
        className="reader"
        onTouchStart={(e) => (touch.current = { x: e.touches[0].clientX, y: e.touches[0].clientY })}
        onTouchEnd={(e) => {
          if (!touch.current || window.getSelection()?.toString()) return;
          const dx = e.changedTouches[0].clientX - touch.current.x;
          const dy = e.changedTouches[0].clientY - touch.current.y;
          touch.current = null;
          if (Math.abs(dx) > 90 && Math.abs(dy) < 50) {
            if (dx < 0 && p.next) router.push(p.next.href);
            if (dx > 0 && p.prev) router.push(p.prev.href);
          }
        }}
      >
        <div className="reader-head">
          <h1 className="book">{p.bookName}</h1>
          <p className="chap">Chapter {p.chapter} · {p.translation.toUpperCase()}</p>
          <Speak className="chip" label="Listen to this chapter" parts={p.verses.map((x) => x.text)} onPart={setSpeaking} />
        </div>

        <div className={`scripture ${layout}`}>
          {p.verses.map((v) => (
            <span
              key={v.v}
              id={`v${v.v}`}
              className={`verse${highlights.includes(v.v) ? ' hl' : ''}${speaking !== null && p.verses[speaking]?.v === v.v ? ' saying' : ''}${selected.includes(v.v) ? ' selected' : ''}`}
              onClick={() => toggleVerse(v.v)}
              role="button"
              tabIndex={0}
              aria-pressed={selected.includes(v.v)}
              onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && (e.preventDefault(), toggleVerse(v.v))}
            >
              <sup className="vnum">{v.v}</sup>
              {v.text}{notes[v.v] && <i className="has-note" title={notes[v.v]}>note</i>}{' '}
            </span>
          ))}
        </div>

        <p className="attribution" ref={end}>
          {p.translationName}. {p.licenseNote}
        </p>
      </main>

      {selected.length > 0 && (
        <div className="actionbar" role="toolbar" aria-label="Selected verses">
          <span className="label">{selectionRef()}</span>
          <button type="button" className="primary" onClick={toggleHighlight}>{allHighlighted ? 'Remove highlight' : 'Highlight'}</button>
          <button type="button" onClick={copy}>Copy</button>
          <button type="button" onClick={share}>Share</button>
          <VerseImageButton className="" text={tidyQuote(chosen())} label={selectionRef()}>Picture</VerseImageButton>
          <button type="button" onClick={() => setNoting(true)}>{notes[selected[0]] ? 'Edit note' : 'Note'}</button>
          <Link href="/ask" onClick={() => carry(`Explain ${selectionRef()}`)}>Explain</Link>
          <button type="button" onClick={() => setSelected([])}>Clear</button>
        </div>
      )}

      <nav className="pager" aria-label="Chapters">
        {p.prev ? (
          <Link href={p.prev.href} aria-label={`Previous: ${p.prev.label}`}><ChevronLeft /><span className="hide-sm">{p.prev.label}</span></Link>
        ) : (
          <span className="disabled"><ChevronLeft /></span>
        )}
        <span className="where">{p.bookName} {p.chapter}</span>
        {p.next ? (
          <Link href={p.next.href} aria-label={`Next: ${p.next.label}`}><span className="hide-sm">{p.next.label}</span><ChevronRight /></Link>
        ) : (
          <span className="disabled"><ChevronRight /></span>
        )}
      </nav>

      {toast && <div className="toast" role="status">{toast}</div>}

      {noting && selected.length > 0 && (
        <div className="overlay" onClick={() => setNoting(false)}>
          <form className="sheet" role="dialog" aria-modal="true" aria-label="Note" onClick={(e) => e.stopPropagation()} onKeyDown={(e) => e.key === 'Escape' && setNoting(false)}
            onSubmit={(e) => {
              e.preventDefault();
              const x = String(new FormData(e.currentTarget).get('note') ?? '').trim().slice(0, 2000), n = { ...notes };
              if (x) n[selected[0]] = x; else delete n[selected[0]];
              setNotes(n); setNoting(false); setSelected([]); flash(x ? 'Note saved' : 'Note removed');
            }}>
            <label className="field">Your note on {p.bookName} {p.chapter}:{selected[0]}<textarea name="note" rows={5} defaultValue={notes[selected[0]] ?? ''} autoFocus /></label>
            <div className="row"><button className="btn btn-primary" type="submit">Save note</button><button type="button" className="btn btn-ghost" onClick={() => setNoting(false)}>Cancel</button></div>
          </form>
        </div>
      )}

      <BookPicker open={pickerOpen} onClose={() => setPickerOpen(false)} currentBook={p.bookId} currentChapter={p.chapter} translation={p.translation} />
      <SiteMenu open={menu} onClose={() => setMenu(false)} />
      <SearchPalette translation={p.translation} />
    </>
  );
}
