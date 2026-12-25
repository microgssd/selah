import type { Metadata } from 'next';
import Link from 'next/link';
import PageHead from '@/components/PageHead';
import Shell from '@/components/Shell';
import Symbol from '@/components/Symbol';
import { OCCASIONS } from '@/content/practices';

export const metadata: Metadata = { title: 'Life’s occasions', description: 'Readings, prayers and ideas for births, weddings, new homes, sickness, grief and more.' };

export default function Page() {
  return (
    <Shell>
      <PageHead title="Life’s occasions" lede="Readings, a prayer and practical ideas for the days that change us." symbol="rings" />
      <div className="wrap body medals"><ul>{OCCASIONS.map((o) => <li key={o.slug}><Link href={`/occasions/${o.slug}`}><Symbol s={o.symbol} size="100%" /><b>{o.name}</b><small>{o.short}</small></Link></li>)}</ul></div>
    </Shell>
  );
}
