'use client';

import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import { ACCOUNTS, signOut, useSession } from '@/lib/auth-client';

/** "Sign in" when signed out; the user's initial with a small menu when signed in. */
export default function AccountButton({ compact = false }: { compact?: boolean }) {
  const { data, isPending } = useSession();
  const [menu, setMenu] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!menu) return;
    const close = (e: MouseEvent) => !ref.current?.contains(e.target as Node) && setMenu(false);
    document.addEventListener('mousedown', close);
    return () => document.removeEventListener('mousedown', close);
  }, [menu]);

  if (!ACCOUNTS) return null;
  if (isPending) return <span className="account-placeholder" aria-hidden="true" />;

  if (!data?.user) {
    return (
      <Link href="/login" className={compact ? 'icon-btn account-in' : 'btn btn-line small sign-in'} aria-label="Sign in">
        {compact ? (
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true"><circle cx="12" cy="8" r="4" /><path d="M4 21c1.5-4 4.5-6 8-6s6.5 2 8 6" /></svg>
        ) : (
          'Sign in'
        )}
      </Link>
    );
  }

  const u = data.user;
  const initial = (u.name || u.email || '?').trim()[0]?.toUpperCase();
  return (
    <div className="account" ref={ref}>
      <button type="button" className="avatar" onClick={() => setMenu((m) => !m)} aria-haspopup="menu" aria-expanded={menu} aria-label={`Account: ${u.name || u.email}`}>
        {u.image ? <img src={u.image} alt="" referrerPolicy="no-referrer" /> : initial}
      </button>
      {menu && (
        <div className="account-menu" role="menu">
          <p className="who"><b>{u.name || 'Signed in'}</b><span>{u.email}</span></p>
          {[['/account', 'My progress'], ['/benefits', 'Member benefits'], ['/journal', 'Prayer list'], ['/reminders', 'Reminders']].map(([h, n]) => <Link key={h} role="menuitem" href={h} onClick={() => setMenu(false)}>{n}</Link>)}
          <button
            role="menuitem"
            type="button"
            onClick={async () => {
              await signOut();
              window.location.reload();
            }}
          >
            Sign out
          </button>
        </div>
      )}
    </div>
  );
}
