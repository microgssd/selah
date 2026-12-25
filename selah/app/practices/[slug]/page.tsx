import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import PageHead from '@/components/PageHead';
import { Refs } from '@/components/Ref';
import Shell from '@/components/Shell';
import Speak from '@/components/Speak';
import { PRACTICES, PRACTICE_BY_SLUG } from '@/content/practices';

type P = { params: { slug: string } };
export const dynamicParams = false;
export const generateStaticParams = () => PRACTICES.map((p) => ({ slug: p.slug }));
export const generateMetadata = ({ params }: P): Metadata => ({ title: PRACTICE_BY_SLUG.get(params.slug)?.name, description: PRACTICE_BY_SLUG.get(params.slug)?.short });

export default function Page({ params }: P) {
  const p = PRACTICE_BY_SLUG.get(params.slug);
  if (!p) notFound();
  const i = PRACTICES.indexOf(p), prev = PRACTICES[(i + PRACTICES.length - 1) % PRACTICES.length], next = PRACTICES[(i + 1) % PRACTICES.length];
  return (
    <Shell>
      <PageHead title={p.name} lede={p.short} symbol={p.symbol} />
      <div className="wrap body article">
        <div className="prose">
          <p className="lead">{p.why}</p>
          {p.note && <p className="care">{p.note}</p>}
          <h2>Step by step</h2>
          <ol className="stepper">{p.steps.map((s) => <li key={s.t}><h3>{s.t}</h3><p>{s.d}</p></li>)}</ol>
          <Speak parts={p.steps.map((s) => `${s.t}. ${s.d}`)} label="Hear the steps" />
        </div>
        <aside>
          <h2>You will need</h2><ul>{p.need.map((x) => <li key={x}>{x}</li>)}</ul>
          <h2>Time</h2><p>{p.time}.</p>
          <h2>Who does it</h2><p>{p.who}.</p>
          <h2>In the Bible</h2><Refs list={p.read} />
          {p.slug === 'rosary' && <p><Link href="/prayers/hail-mary">Words of the Hail Mary</Link></p>}
        </aside>
        <nav className="turn" aria-label="More practices"><Link href={`/practices/${prev.slug}`}><small>Previous</small>{prev.name}</Link><Link href={`/practices/${next.slug}`}><small>Next</small>{next.name}</Link></nav>
      </div>
    </Shell>
  );
}
