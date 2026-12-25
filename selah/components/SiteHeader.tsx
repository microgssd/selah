'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import { useMember } from '@/lib/member';
import { MENU } from '@/lib/menu';
import { here } from '@/lib/platform';
import AccountButton from './AccountButton';
import { SearchIcon } from './icons';
import Mark from './Mark';
import SiteMenu from './SiteMenu';
import SearchPalette from './SearchPalette';
import Symbol from './Symbol';

export function ThemeButton() {
  return (
    <button
      type="button"
      className="hbtn"
      aria-label="Switch between day and night colors"
      onClick={() => {
        const d = document.documentElement, night = d.dataset.tone !== 'night';
        d.dataset.tone = night ? 'night' : 'day';
        try { localStorage.setItem('selah:theme', d.dataset.tone); } catch {}
      }}
    >
      <Symbol s="moon" size={26} plain />
    </button>
  );
}

const BAR = [
  { href: '/', name: 'Home', s: 'house' }, { href: '/read', name: 'Bible', s: 'book' }, { href: '/prayer', name: 'Pray', s: 'hands' }, { href: '/calendar', name: 'Calendar', s: 'calendar' },
] as const;

export default function SiteHeader() {
  const path = usePathname();
  const me = useMember();
  const nav = useRef<HTMLElement>(null);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    try { sessionStorage.setItem('selah:from', here()); } catch {} // where the Bible's back button returns to
    setOpen(false);
    nav.current?.querySelectorAll('details').forEach((d) => (d.open = false));
  }, [path]);
  useEffect(() => {
    const close = (e: Event) => {
      if (e instanceof KeyboardEvent && e.key !== 'Escape') return;
      nav.current?.querySelectorAll('details[open]').forEach((d) => { if (e instanceof KeyboardEvent || !d.contains(e.target as Node)) (d as HTMLDetailsElement).open = false; });
      if (e instanceof KeyboardEvent) setOpen(false);
    };
    document.addEventListener('click', close);
    document.addEventListener('keydown', close);
    return () => { document.removeEventListener('click', close); document.removeEventListener('keydown', close); };
  }, []);

  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <div className="top">
        <div className="wrap top-in">
          <Link href="/" className="brand"><Mark size={36} />Selah</Link>
          <nav ref={nav} className="nav" aria-label="Main">
            {MENU.slice(0, 4).map((g, i) => (
              <details key={g.name} className={i > 1 ? 'right' : ''}>
                <summary>{g.name}</summary>
                <div className="drop">
                  {g.items.map((x) => (
                    <Link key={x.href} href={x.href} aria-current={path === x.href ? 'page' : undefined}>
                      <Symbol s={x.symbol} size={42} />
                      <span><b>{x.name}</b><small>{x.line}</small></span>
                    </Link>
                  ))}
                </div>
              </details>
            ))}
          </nav>
          <div className="top-end">
            <button type="button" className="hbtn" aria-label="Search" onClick={() => window.dispatchEvent(new Event('selah:search'))}><SearchIcon /></button>
            <ThemeButton />
            {me.ready && !me.member && <Link href="/membership" className="btn btn-sun small plus-link">Selah Plus</Link>}
            <AccountButton />
          </div>
        </div>
      </div>
      <nav className="tabs" aria-label="Quick links">
        {BAR.map((x) => (
          <Link key={x.href} href={x.href} aria-current={(x.href === '/' ? path === '/' : path.startsWith(x.href)) ? 'page' : undefined}><Symbol s={x.s} size={26} plain />{x.name}</Link>
        ))}
        <button type="button" onClick={() => setOpen(true)} aria-haspopup="dialog"><Symbol s="spark" size={26} plain />More</button>
      </nav>
      <SiteMenu open={open} onClose={() => setOpen(false)} />
      <SearchPalette translation="kjv" />
    </>
  );
}
