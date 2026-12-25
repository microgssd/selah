import type { Metadata } from 'next';
import PageHead from '@/components/PageHead';
import Ref from '@/components/Ref';
import Shell from '@/components/Shell';
import { NAMES } from '@/content/learn';

export const metadata: Metadata = { title: 'Names of God', description: 'The names of God in the Bible, with their meanings and where to find them.' };

export default function Page() {
  return (
    <Shell>
      <PageHead title="Names of God" lede="In the Bible a name tells you what someone is like. Pray with one of these today." symbol="crown" />
      <div className="wrap body">
        {NAMES.map((g) => (
          <section key={g.group} className="names">
            <h2 className="sub">{g.group}</h2>
            <dl>{g.items.map((x) => <div key={x.name}><dt>{x.name}<small>{x.lang}</small></dt><dd><b>{x.means}</b><p>{x.note} <Ref r={x.ref} /></p></dd></div>)}</dl>
          </section>
        ))}
      </div>
    </Shell>
  );
}
