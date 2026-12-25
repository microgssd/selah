'use client';

import Link from 'next/link';
import { useEffect, useRef } from 'react';
import { MENU } from '@/lib/menu';
import { CloseIcon } from './icons';
import Mark from './Mark';
import Symbol from './Symbol';

/** The full-screen menu, opened from the phone tab bar and from the Bible reader. */
export default function SiteMenu({ open, onClose }: { open: boolean; onClose: () => void }) {
  const close = useRef<HTMLButtonElement>(null);
  const done = useRef(onClose);
  done.current = onClose;
  useEffect(() => {
    if (!open) return;
    const before = document.activeElement as HTMLElement | null;
    const key = (e: KeyboardEvent) => e.key === 'Escape' && done.current();
    document.body.style.overflow = 'hidden';
    document.addEventListener('keydown', key);
    close.current?.focus();
    return () => { document.body.style.overflow = ''; document.removeEventListener('keydown', key); before?.focus?.(); };
  }, [open]);
  if (!open) return null;
  return (
    <div className="menu" role="dialog" aria-modal="true" aria-label="All sections">
      <div className="menu-in">
        <div className="menu-top"><Link href="/" className="brand" onClick={onClose}><Mark size={32} />Selah</Link><span className="row"><button type="button" className="btn btn-line small" onClick={() => { onClose(); setTimeout(() => window.dispatchEvent(new Event('selah:search')), 0); }}>Search</button><button ref={close} type="button" className="hbtn" onClick={onClose} aria-label="Close menu"><CloseIcon /></button></span></div>
        <div className="menu-groups">
          {MENU.map((g) => (
            <section key={g.name}>
              <h2>{g.name}</h2>
              <div>{g.items.map((x) => <Link key={x.href} href={x.href} onClick={onClose}><Symbol s={x.symbol} size={48} />{x.name}</Link>)}</div>
            </section>
          ))}
        </div>
      </div>
    </div>
  );
}
