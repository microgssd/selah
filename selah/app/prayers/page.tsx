import type { Metadata } from 'next';
import Link from 'next/link';
import PageHead from '@/components/PageHead';
import Shell from '@/components/Shell';
import { PRAYERS, PRAYER_GROUPS } from '@/content/prayers';

export const metadata: Metadata = { title: 'Prayers', description: 'Creeds, blessings, graces and prayers for hard days, old and new.' };

export default function Page() {
  return (
    <Shell>
      <PageHead title="Prayers" lede="Words the church has prayed for centuries, and a few new ones for the days when you have none." symbol="hands" />
      <div className="wrap body">
        {PRAYER_GROUPS.map((g) => (
          <section key={g} className="library prayers">
            <h2>{g}</h2>
            <ul>{PRAYERS.filter((p) => p.group === g).map((p) => <li key={p.slug}><Link href={`/prayers/${p.slug}`}><b>{p.name}</b><span className="first-line">{p.text[0].split('\n')[0]}</span></Link></li>)}</ul>
          </section>
        ))}
      </div>
    </Shell>
  );
}
