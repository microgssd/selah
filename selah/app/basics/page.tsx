import type { Metadata } from 'next';
import PageHead from '@/components/PageHead';
import Ref from '@/components/Ref';
import Shell from '@/components/Shell';
import Symbol from '@/components/Symbol';
import { BASICS } from '@/content/learn';

export const metadata: Metadata = { title: 'The basics', description: 'The Bible’s story, the Ten Commandments, the Beatitudes, the fruit of the Spirit and more.' };

export default function Page() {
  return (
    <Shell>
      <PageHead title="The basics" lede="The things people often feel they should already know. No one will mind if you don’t." symbol="tablets" />
      <div className="wrap body">
        <nav className="chips" aria-label="Topics">{BASICS.map((t) => <a key={t.id} className="chip" href={`#${t.id}`}>{t.name}</a>)}</nav>
        {BASICS.map((t) => (
          <section key={t.id} id={t.id} className="basic">
            <div><Symbol s={t.symbol} size={120} /><h2>{t.name}</h2><p>{t.intro}</p><p><Ref r={t.ref} /></p></div>
            <ol>{t.items.map(([a, b]) => <li key={a}><b>{a}</b><span>{b}</span></li>)}</ol>
          </section>
        ))}
      </div>
    </Shell>
  );
}
