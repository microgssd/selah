import type { Metadata } from 'next';
import Link from 'next/link';
import PageHead from '@/components/PageHead';
import Shell from '@/components/Shell';
import Symbol from '@/components/Symbol';
import { PRACTICES } from '@/content/practices';

export const metadata: Metadata = { title: 'Practices', description: 'Christian rituals and habits, explained step by step.' };

export default function Page() {
  return (
    <Shell>
      <PageHead title="Practices" lede="The habits and rituals of Christian life, step by step. Try one this week." symbol="cup" />
      <div className="wrap body">
        {(['Every day', 'In church', 'By season'] as const).map((g) => (
          <section key={g}>
            <h2 className="sub">{g}</h2>
            <ul className="rows two">
              {PRACTICES.filter((p) => p.group === g).map((p) => <li key={p.slug}><Link href={`/practices/${p.slug}`}><Symbol s={p.symbol} size={76} /><span><b>{p.name}</b><small>{p.short}</small></span></Link></li>)}
            </ul>
          </section>
        ))}
      </div>
    </Shell>
  );
}
