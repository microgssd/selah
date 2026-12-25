import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import Ref from '@/components/Ref';
import Scene from '@/components/Scene';
import Shell from '@/components/Shell';
import Hear from '@/components/Hear';
import { STORIES, STORY_BY_SLUG } from '@/content/stories';

type P = { params: { slug: string } };
export const dynamicParams = false;
export const generateStaticParams = () => STORIES.map((s) => ({ slug: s.slug }));
export const generateMetadata = ({ params }: P): Metadata => ({ title: STORY_BY_SLUG.get(params.slug)?.title, description: STORY_BY_SLUG.get(params.slug)?.short });

export default function Page({ params }: P) {
  const s = STORY_BY_SLUG.get(params.slug);
  if (!s) notFound();
  const next = STORIES[(STORIES.indexOf(s) + 1) % STORIES.length];
  return (
    <Shell>
      <article className="tale">
        <Scene story={s} className="tale-art" />
        <div className="wrap narrow">
          <h1>{s.title}</h1>
          <p className="lead">{s.short}</p>
          <div className="row"><Hear track={{ id: `story-${s.slug}`, title: s.title, href: `/stories/${s.slug}`, clips: [`story-${s.slug}`] }} parts={[s.title, ...s.text]} label="Read it to me" /><Ref r={s.ref}>Read {s.ref} in the Bible</Ref></div>
          <div className="tale-text">{s.text.map((x) => <p key={x}>{x}</p>)}</div>
          <aside><h2>To think about</h2><p>{s.think}</p></aside>
        </div>
        <Link className="tale-next" href={`/stories/${next.slug}`}><Scene story={next} /><span><small>Next story</small><b>{next.title}</b></span></Link>
      </article>
    </Shell>
  );
}
