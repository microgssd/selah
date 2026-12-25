'use client';

import { loadSearch } from '@/lib/lookup';
import { useRouter } from 'next/navigation';
import { useCallback, useEffect, useRef, useState } from 'react';
import { SearchIcon } from './icons';

type Result = { ref: string; href: string; text: string };
type Response = { reference: { label: string; href: string } | null; pages?: { kind: string; name: string; text: string; href: string }[]; results: Result[]; error?: string };

/** Opens with ⌘K / Ctrl+K or "/" anywhere, or via the `selah:search` event. */
export default function SearchPalette({ translation }: { translation: string }) {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [q, setQ] = useState('');
  const [data, setData] = useState<Response | null>(null);
  const [loading, setLoading] = useState(false);
  const [active, setActive] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const typing = (e.target as HTMLElement)?.closest('input, textarea, [contenteditable]');
      if ((e.key === 'k' && (e.metaKey || e.ctrlKey)) || (e.key === '/' && !typing)) {
        e.preventDefault();
        setOpen(true);
      }
    };
    const onOpen = () => setOpen(true);
    window.addEventListener('keydown', onKey);
    window.addEventListener('selah:search', onOpen);
    return () => {
      window.removeEventListener('keydown', onKey);
      window.removeEventListener('selah:search', onOpen);
    };
  }, []);

  useEffect(() => {
    if (open) setTimeout(() => inputRef.current?.focus(), 10);
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const term = q.trim();
    if (term.length < 2) {
      setData(null);
      return;
    }
    const ctrl = new AbortController();
    const timer = setTimeout(async () => {
      setLoading(true);
      try {
        const found = await loadSearch(term, translation, ctrl.signal);
        if (ctrl.signal.aborted) return;
        setData(found);
        setActive(0);
      } catch {
        /* aborted */
      } finally {
        setLoading(false);
      }
    }, 220);
    return () => {
      clearTimeout(timer);
      ctrl.abort();
    };
  }, [q, open, translation]);

  const items: Result[] = [
    ...(data?.reference ? [{ ref: 'Go to', href: data.reference.href, text: data.reference.label }] : []),
    ...(data?.pages ?? []).map((x) => ({ ref: x.kind, href: x.href, text: x.name })),
    ...(data?.results ?? []),
  ];

  const close = useCallback(() => {
    setOpen(false);
    setQ('');
    setData(null);
  }, []);

  const go = (href: string) => {
    close();
    router.push(href);
  };

  if (!open) return null;

  const words = q.replace(/["“”]/g, '').trim().split(/\s+/).filter((w) => w.length > 2);

  return (
    <div className="overlay" onClick={close}>
      <div className="palette" role="dialog" aria-modal="true" aria-label="Search the Bible" onClick={(e) => e.stopPropagation()}>
        <div className="palette-input">
          <SearchIcon />
          <label htmlFor="palette-q" className="sr-only">Search a word or go to a verse</label>
          <input
            id="palette-q"
            ref={inputRef}
            value={q}
            placeholder="Try “John 3:16”, “ps 23” or “peace”"
            autoComplete="off"
            onChange={(e) => setQ(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Escape') close();
              if (e.key === 'ArrowDown') { e.preventDefault(); setActive((a) => Math.min(a + 1, items.length - 1)); }
              if (e.key === 'ArrowUp') { e.preventDefault(); setActive((a) => Math.max(a - 1, 0)); }
              if (e.key === 'Enter' && items[active]) go(items[active].href);
            }}
            role="combobox"
            aria-expanded={items.length > 0}
            aria-controls="palette-results"
          />
          <button className="icon-btn" type="button" onClick={close} aria-label="Close search" style={{ border: 0 }}>Esc</button>
        </div>

        {q.trim().length < 2 ? (
          <p className="palette-hint">Type a reference to go straight there, or any word to search the {translation.toUpperCase()}, holy days, prayers and stories.</p>
        ) : loading && !data ? (
          <p className="palette-hint">Searching…</p>
        ) : data?.error ? (
          <p className="palette-hint">{data.error}</p>
        ) : items.length === 0 ? (
          <p className="palette-hint">Nothing found for “{q.trim()}”.</p>
        ) : (
          <ul className="palette-list" id="palette-results" role="listbox">
            {items.map((it, i) => (
              <li key={it.href + i} role="option" aria-selected={i === active} onMouseEnter={() => setActive(i)}>
                <a href={it.href} onClick={(e) => { e.preventDefault(); go(it.href); }}>
                  <span className="ref">{it.ref}</span>
                  <span className="txt">{highlight(it.text, words)}</span>
                </a>
              </li>
            ))}
          </ul>
        )}
        <div className="palette-foot"><span>↑ ↓ to move</span><span>Enter to open</span><span>Esc to close</span></div>
      </div>
    </div>
  );
}

function highlight(text: string, words: string[]) {
  if (!words.length) return text;
  const re = new RegExp(`\\b(${words.map((w) => w.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|')})`, 'gi');
  return text.split(re).map((part, i) => (i % 2 ? <mark key={i}>{part}</mark> : part));
}
