import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { NextDate } from '@/components/CalendarView';
import PageHead from '@/components/PageHead';
import { Refs } from '@/components/Ref';
import Shell from '@/components/Shell';
import Speak from '@/components/Speak';
import { DAYS, DAY_BY_SLUG } from '@/content/days';

type P = { params: { slug: string } };
export const dynamicParams = false;
export const generateStaticParams = () => DAYS.map((d) => ({ slug: d.slug }));
export const generateMetadata = ({ params }: P): Metadata => ({ title: DAY_BY_SLUG.get(params.slug)?.name, description: DAY_BY_SLUG.get(params.slug)?.short });

const COLOUR = { violet: 'violet, for waiting and turning back', white: 'white or gold, for joy', green: 'green, for growth', red: 'red, for the Spirit and the martyrs', rose: 'rose', black: 'black, or no color at all' };

export default function Page({ params }: P) {
  const d = DAY_BY_SLUG.get(params.slug);
  if (!d) notFound();
  const i = DAYS.indexOf(d), prev = DAYS[(i + DAYS.length - 1) % DAYS.length], next = DAYS[(i + 1) % DAYS.length];
  return (
    <Shell>
      <PageHead title={d.name} lede={d.short} symbol={d.symbol}><p><NextDate slug={d.slug} /></p></PageHead>
      <div className="wrap body article">
        <div className="prose">
          <h2>What it means</h2>
          {d.about.map((x) => <p key={x}>{x}</p>)}
          <h2>How to keep it</h2>
          <ul className="ticks">{d.keep.map((x) => <li key={x}>{x}</li>)}</ul>
          <h2>A prayer for the day</h2>
          <blockquote className="pray">{d.prayer}</blockquote>
          <Speak parts={[d.prayer]} label="Hear the prayer" />
        </div>
        <aside>
          <h2>Readings</h2><Refs list={d.read} />
          <h2>When</h2><p>{d.when}.</p>
          {d.who && <><h2>Who keeps it</h2><p>{d.who}.</p></>}
          {d.kind !== 'special' && <><h2>Church color</h2><p>Usually {COLOUR[d.colour]}.</p></>}
          <p><Link href="/reminders">Remind me the evening before</Link></p>
        </aside>
        <nav className="turn" aria-label="More holy days"><Link href={`/days/${prev.slug}`}><small>Before</small>{prev.name}</Link><Link href={`/days/${next.slug}`}><small>After</small>{next.name}</Link></nav>
      </div>
    </Shell>
  );
}
