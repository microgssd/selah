'use client';

import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import { MEMBER_PLANS, money, TRIAL_DAYS } from '@/content/membership';
import { CloseIcon } from './icons';
import Symbol from './Symbol';

/** A calm note when someone opens something that is part of Selah Plus. */
export default function JoinSheet() {
  const [what, setWhat] = useState('');
  const close = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    const open = (e: Event) => setWhat((e as CustomEvent<string>).detail);
    window.addEventListener('selah:join', open);
    return () => window.removeEventListener('selah:join', open);
  }, []);
  useEffect(() => {
    if (!what) return;
    const before = document.activeElement as HTMLElement | null;
    const key = (e: KeyboardEvent) => e.key === 'Escape' && setWhat('');
    document.addEventListener('keydown', key);
    close.current?.focus();
    return () => { document.removeEventListener('keydown', key); before?.focus?.(); };
  }, [what]);
  if (!what) return null;
  const y = MEMBER_PLANS.find((p) => p.id === 'yearly')!;
  return (
    <div className="overlay" onClick={() => setWhat('')}>
      <div className="sheet join" role="dialog" aria-modal="true" aria-labelledby="join-h" onClick={(e) => e.stopPropagation()}>
        <button ref={close} type="button" className="hbtn" onClick={() => setWhat('')} aria-label="Close"><CloseIcon /></button>
        <Symbol s="key" size={92} />
        <h2 id="join-h">{what} is part of Selah Plus</h2>
        <p>Members get every recorded prayer, six guided journeys, sleep stories and more. It costs {money(y.price / 12)} a month, billed yearly at {money(y.price)}.</p>
        <Link className="btn btn-primary" href="/membership" onClick={() => setWhat('')}>See the plans</Link>
        <p className="hint">Free for {TRIAL_DAYS} days. The Bible and the words of every prayer always stay free.</p>
      </div>
    </div>
  );
}
