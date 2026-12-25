import type { Metadata } from 'next';
import Link from 'next/link';
import PageHead from '@/components/PageHead';
import Scene from '@/components/Scene';
import Shell from '@/components/Shell';
import { STORIES } from '@/content/stories';

export const metadata: Metadata = { title: 'Bible stories', description: '25 Bible stories retold in plain English, each with its own illustration.' };

export default function Page() {
  return (
    <Shell>
      <PageHead title="Bible stories" lede="From the first light to the road to Damascus, retold in plain English for all ages." symbol="ark" />
      <div className="wrap body">
        {(['Old Testament', 'Life of Jesus', 'Parables', 'The early church'] as const).map((g) => (
          <section key={g}>
            <h2 className="sub">{g}</h2>
            <ul className="tales">{STORIES.filter((s) => s.part === g).map((s) => <li key={s.slug}><Link href={`/stories/${s.slug}`}><Scene story={s} /><b>{s.title}</b><small>{s.short}</small></Link></li>)}</ul>
          </section>
        ))}
      </div>
    </Shell>
  );
}
