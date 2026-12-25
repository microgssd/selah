import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import Mark from '@/components/Mark';
import Shell from '@/components/Shell';
import Hear from '@/components/Hear';
import { PRAYERS, PRAYER_BY_SLUG } from '@/content/prayers';

type P = { params: { slug: string } };
export const dynamicParams = false;
export const generateStaticParams = () => PRAYERS.map((p) => ({ slug: p.slug }));
export const generateMetadata = ({ params }: P): Metadata => ({ title: PRAYER_BY_SLUG.get(params.slug)?.name, description: PRAYER_BY_SLUG.get(params.slug)?.about });

export default function Page({ params }: P) {
  const p = PRAYER_BY_SLUG.get(params.slug);
  if (!p) notFound();
  const i = PRAYERS.indexOf(p), next = PRAYERS[(i + 1) % PRAYERS.length];
  return (
    <Shell>
      <article className="prayer-page">
        <Mark size={72} />
        <h1>{p.name}</h1>
        <p className="from">{p.from}</p>
        <div className="prayer-text">{p.text.map((x) => <p key={x}>{x}</p>)}</div>
        <div className="row"><Hear className="btn btn-sun" plain="btn btn-line" track={{ id: `prayer-${p.slug}`, title: p.name, href: `/prayers/${p.slug}`, clips: [`prayer-${p.slug}`] }} parts={p.text} label="Hear it" /></div>
        <p className="about">{p.about}</p>
        <p><Link href="/prayers">All prayers</Link> <Link href={`/prayers/${next.slug}`}>Next: {next.name}</Link></p>
      </article>
    </Shell>
  );
}
