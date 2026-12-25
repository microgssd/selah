import Link from 'next/link';
import { Upcoming } from '@/components/CalendarView';
import { AskBox, Hero, Today } from '@/components/Home';
import { DailyCard } from '@/components/DailyFive';
import Intro from '@/components/Intro';
import { PlusBand } from '@/components/Plus';
import Scene from '@/components/Scene';
import Shell from '@/components/Shell';
import Symbol from '@/components/Symbol';
import { OCCASIONS, PRACTICES } from '@/content/practices';
import { STORY_BY_SLUG } from '@/content/stories';
import { dailyVerses } from '@/lib/daily';

export default async function Home() {
  const verses = await dailyVerses();
  const stories = ['nativity', 'prodigal-son', 'creation', 'calming-storm', 'burning-bush'].map((s) => STORY_BY_SLUG.get(s)!);
  return (
    <>
      <Intro />
      <Shell>
        <Hero verses={verses} />
        <div className="wrap"><DailyCard /></div>
        <Today />

        <section className="wrap band">
          <div className="band-head"><h2>Coming up in the Christian year</h2><Link href="/calendar">Open the calendar</Link></div>
          <Upcoming />
        </section>

        <section className="story-band">
          <div className="wrap">
            <div className="band-head"><h2>Stories worth telling again</h2><Link href="/stories">All 25 stories</Link></div>
            <div className="mosaic">
              {stories.map((s) => (
                <Link key={s.slug} href={`/stories/${s.slug}`}><Scene story={s} /><span><b>{s.title}</b>{s.short}</span></Link>
              ))}
            </div>
          </div>
        </section>

        <section className="wrap band twin">
          <div>
            <h2>Practices, step by step</h2>
            <p>How Christians pray, fast, feast and rest. Each guide says who keeps it and why.</p>
            <ul className="mini">
              {['lectio-divina', 'communion', 'advent-wreath', 'home-blessing', 'daily-examen'].map((s) => { const p = PRACTICES.find((x) => x.slug === s)!; return <li key={s}><Link href={`/practices/${s}`}><Symbol s={p.symbol} size={52} />{p.name}</Link></li>; })}
            </ul>
            <Link href="/practices">All practices</Link>
          </div>
          <div>
            <h2>For life’s big days</h2>
            <p>Readings, ideas and a prayer for the days that matter most, and the days that hurt.</p>
            <ul className="mini">
              {['wedding', 'new-baby', 'grief', 'anxiety', 'new-job'].map((s) => { const o = OCCASIONS.find((x) => x.slug === s)!; return <li key={s}><Link href={`/occasions/${s}`}><Symbol s={o.symbol} size={52} />{o.name}</Link></li>; })}
            </ul>
            <Link href="/occasions">All occasions</Link>
          </div>
        </section>

        <PlusBand />
        <section className="ask-band">
          <div className="wrap">
            <div><h2>Ask Selah AI</h2><p>Bring the question you have been carrying. Answers point to chapter and verse, and where Christians differ, you will hear each side fairly.</p></div>
            <AskBox />
          </div>
        </section>
      </Shell>
    </>
  );
}
