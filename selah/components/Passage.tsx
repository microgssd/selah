'use client';

import { useEffect, useState } from 'react';
import { loadPassage } from '@/lib/lookup';
import { useItem } from '@/lib/store';
import { TRANSLATIONS } from '@/lib/translations';
import Ref from './Ref';

type P = { label: string; verses: { v: number; text: string }[] };
const cache = new Map<string, P>();

/** The reader's preferred translation for passages outside the Bible page. */
export function useTranslation() {
  return useItem<string>('set:translation', 'bsb');
}
export function TranslationPicker() {
  const [t, set] = useTranslation();
  return (
    <div className="seg" role="group" aria-label="Translation">
      {TRANSLATIONS.map((x) => <button key={x.id} type="button" aria-pressed={t === x.id} onClick={() => set(x.id)} title={x.name}>{x.short}</button>)}
    </div>
  );
}
export function usePassage(r: string): P | null | 'error' {
  const [t, , ready] = useTranslation();
  const [p, set] = useState<P | null | 'error'>(null);
  useEffect(() => {
    if (!ready) return;
    const k = `${t}|${r}`;
    if (cache.has(k)) return set(cache.get(k)!);
    let live = true;
    set(null);
    loadPassage(r, t)
      .then((d: P) => { cache.set(k, d); if (live) set(d); })
      .catch(() => live && set('error'));
    return () => { live = false; };
  }, [r, t, ready]);
  return p;
}
export default function Passage({ r, title }: { r: string; title?: string }) {
  const p = usePassage(r);
  const [t] = useTranslation();
  return (
    <section className="passage">
      <h3>{title && <span>{title}</span>}<Ref r={r} t={t} /></h3>
      {p === 'error' ? <p>We couldn’t load this passage. Check your connection, then open it in the Bible.</p> : !p ? <p className="loading" aria-busy="true">Loading the passage</p> : (
        <div>{p.verses.map((v) => <p key={v.v}>{p.verses.length > 1 && <sup>{v.v}</sup>}{v.text}</p>)}</div>
      )}
    </section>
  );
}
