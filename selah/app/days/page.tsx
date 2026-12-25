import type { Metadata } from 'next';
import Link from 'next/link';
import PageHead from '@/components/PageHead';
import Shell from '@/components/Shell';
import Symbol from '@/components/Symbol';
import { DAYS } from '@/content/days';

export const metadata: Metadata = { title: 'Holy days', description: 'Feasts, fasts, saints’ days and special days: what each one means and how to keep it.' };

const GROUPS: [string, string, (d: (typeof DAYS)[number]) => boolean][] = [
  ['The great days', 'The feasts and fasts that shape the whole year.', (d) => !!d.major && d.kind !== 'special'],
  ['More feasts and fasts', 'Quieter days, rich in meaning.', (d) => !d.major && (d.kind === 'feast' || d.kind === 'fast')],
  ['Saints and heroes', 'People whose lives still teach us.', (d) => d.kind === 'saint'],
  ['Special days', 'National days, family days and days of prayer.', (d) => d.kind === 'special'],
];

export default function Page() {
  return (
    <Shell>
      <PageHead title="Holy days" lede="What each day means, when it falls and how to keep it at home." symbol="star">
        <p className="row"><Link className="btn btn-sun" href="/calendar">See them on the calendar</Link><Link className="btn btn-line" href="/reminders">Remind me the evening before</Link></p>
      </PageHead>
      <div className="wrap body">
        {GROUPS.map(([name, line, f]) => (
          <section key={name} className="medals">
            <h2>{name}</h2><p>{line}</p>
            <ul>{DAYS.filter(f).map((d) => <li key={d.slug}><Link href={`/days/${d.slug}`}><Symbol s={d.symbol} size="100%" className={`c-${d.colour}`} /><b>{d.name}</b><small>{d.when}</small></Link></li>)}</ul>
          </section>
        ))}
      </div>
    </Shell>
  );
}
