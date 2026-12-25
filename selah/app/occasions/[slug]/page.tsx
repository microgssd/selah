import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import PageHead from '@/components/PageHead';
import Passage from '@/components/Passage';
import { Refs } from '@/components/Ref';
import Shell from '@/components/Shell';
import Speak from '@/components/Speak';
import { OCCASIONS, OCCASION_BY_SLUG } from '@/content/practices';

type P = { params: { slug: string } };
export const dynamicParams = false;
export const generateStaticParams = () => OCCASIONS.map((o) => ({ slug: o.slug }));
export const generateMetadata = ({ params }: P): Metadata => ({ title: OCCASION_BY_SLUG.get(params.slug)?.name, description: OCCASION_BY_SLUG.get(params.slug)?.short });

export default function Page({ params }: P) {
  const o = OCCASION_BY_SLUG.get(params.slug);
  if (!o) notFound();
  const i = OCCASIONS.indexOf(o), prev = OCCASIONS[(i + OCCASIONS.length - 1) % OCCASIONS.length], next = OCCASIONS[(i + 1) % OCCASIONS.length];
  return (
    <Shell>
      <PageHead title={o.name} lede={o.short} symbol={o.symbol} />
      <div className="wrap body article">
        <div className="prose">
          <p className="lead">{o.intro}</p>
          {o.note && <p className="care">{o.note}</p>}
          <h2>A prayer</h2>
          <blockquote className="pray">{o.prayer}</blockquote>
          <Speak parts={[o.prayer]} label="Hear the prayer" />
          <Passage r={o.read[0]} title="Read" />
        </div>
        <aside>
          <h2>What helps</h2><ul className="ticks">{o.ideas.map((x) => <li key={x}>{x}</li>)}</ul>
          <h2>Readings</h2><Refs list={o.read} />
        </aside>
        <nav className="turn" aria-label="More occasions"><Link href={`/occasions/${prev.slug}`}><small>Previous</small>{prev.name}</Link><Link href={`/occasions/${next.slug}`}><small>Next</small>{next.name}</Link></nav>
      </div>
    </Shell>
  );
}
