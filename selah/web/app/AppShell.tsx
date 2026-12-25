import { usePathname } from '@/web/nav';
import Link from '@/web/nav';
import { useEffect } from 'react';
import AccountButton from '@/components/AccountButton';
import { ChevronLeft, SearchIcon } from '@/components/icons';
import Mark from '@/components/Mark';
import SearchPalette from '@/components/SearchPalette';
import Symbol from '@/components/Symbol';
import { useSession } from '@/lib/auth-client';
import { MENU } from '@/lib/menu';
import { here } from '@/lib/platform';

export const TABS = [
  { href: '/', name: 'Today', s: 'sunrise' }, { href: '/read', name: 'Bible', s: 'book' }, { href: '/prayer', name: 'Pray', s: 'hands' }, { href: '/explore', name: 'Explore', s: 'star' }, { href: '/account', name: 'Me', s: 'tree' },
] as const;
/** Which tab a page belongs to, so people always know where they are. */
const HOME: Record<string, string> = { read: '/read', plans: '/read', memorize: '/read', prayer: '/prayer', prayers: '/prayer', sleep: '/prayer', journal: '/prayer', reminders: '/prayer', today: '/', account: '/account', membership: '/account', benefits: '/account', donate: '/account', offline: '/account', login: '/account', privacy: '/account', terms: '/account', about: '/account', app: '/account' };
const NAMES: Record<string, string> = { ...Object.fromEntries(MENU.flatMap((g) => g.items.map((x) => [x.href, x.name]))), '/offline': 'Saved for offline', '/login': 'Sign in', '/privacy': 'Privacy', '/terms': 'Terms', '/about': 'About' };

export function Tabs() {
  const path = usePathname(), at = path === '/' ? '/' : (HOME[path.split('/')[1]] ?? '/explore');
  return <nav className="tabs" aria-label="Main">{TABS.map((x) => <Link key={x.href} href={x.href} aria-current={at === x.href ? 'page' : undefined}><Symbol s={x.s} size={27} plain />{x.name}</Link>)}</nav>;
}
export function AppBar() {
  const path = usePathname(), root = TABS.some((t) => t.href === path), up = '/' + path.split('/').filter(Boolean)[0], { data } = useSession();
  useEffect(() => { try { sessionStorage.setItem('selah:from', here()); } catch {} }, [path]);
  if (path === '/') return null;
  return (
    <header className={`abar${path === '/sleep' ? ' night' : ''}`}>
      {root ? <Link href="/" className="brand"><Mark size={32} />Selah</Link> : <button type="button" className="abar-back" onClick={() => (history.length > 1 ? history.back() : (location.hash = '#home'))}><ChevronLeft /><b>{NAMES[path] ?? NAMES[up] ?? 'Back'}</b></button>}
      <span><button type="button" className="hbtn" aria-label="Search" onClick={() => window.dispatchEvent(new Event('selah:search'))}><SearchIcon /></button>{path !== '/account' && data?.user && <AccountButton />}</span>
    </header>
  );
}
export default function AppShell({ children }: { children: React.ReactNode }) {
  return <><AppBar /><main id="main" className="amain">{children}</main><Tabs /><SearchPalette translation="kjv" /></>;
}
