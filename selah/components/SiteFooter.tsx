import Link from 'next/link';
import { MENU } from '@/lib/menu';
import Mark from './Mark';

export default function SiteFooter() {
  return (
    <footer className="foot">
      <div className="wrap foot-in">
        <div className="foot-brand">
          <span className="brand"><Mark size={44} />Selah</span>
          <p>A quiet place to read the Bible, pray and keep the Christian year. For every tradition, and for anyone who is curious.</p>
        </div>
        {MENU.map((g) => (
          <nav key={g.name} aria-label={g.name}>
            <h2>{g.name}</h2>
            {g.items.map((x) => <Link key={x.href} href={x.href}>{x.name}</Link>)}
          </nav>
        ))}
      </div>
      <div className="wrap foot-end">
        <p>If you are in crisis in the US, call or text 988 at any hour.</p>
        <p><Link href="/login">Sign in</Link><Link href="/about">About and sources</Link><Link href="/terms">Terms and refunds</Link><Link href="/privacy">Privacy</Link></p>
      </div>
    </footer>
  );
}
