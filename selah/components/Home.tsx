'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import { PLAN_BY_ID, type PlanState } from '@/content/plans';
import { daysBetween } from '@/content/days';
import { fmt, iso, seasonOf } from '@/lib/church-year';
import { carry } from '@/lib/carry';
import { useItems, useNow } from '@/lib/store';
import { useToday } from './CalendarView';
import Basilica from './Basilica';
import Dial from './Dial';
import Ref from './Ref';
import { streakOf } from './Quiz';
import Symbol from './Symbol';
import VerseImageButton from './VerseImage';
import { HABITS, useWalk } from './Walk';

/** On the greatest days the page greets people the way the church does. */
const FEAST: Record<string, string> = { christmas: 'Merry Christmas.', easter: 'Christ is risen!', 'orthodox-easter': 'Christ is risen!', pentecost: 'Come, Holy Spirit.', epiphany: 'Follow the star.', 'good-friday': 'It is finished.' };

type Verse = { ref: string; kjv: string; bsb: string };

export function Hero({ verses }: { verses: Verse[] }) {
  const now = useNow();
  const t = useToday();
  const v = verses[t === null ? 0 : t % verses.length];
  const h = now?.getHours() ?? 9;
  const hello = h < 5 ? 'Still awake?' : h < 12 ? 'Good morning.' : h < 18 ? 'Good afternoon.' : 'Good evening.';
  return (
    <section className={`hero${t === null ? ' wait' : ''}`}>
      <div className="wrap hero-in">
        <div className="hero-text">
          <p className="hero-day">{t === null ? ' ' : <><span>{fmt(t)}</span><Link href="/calendar"><i aria-hidden="true" />{seasonOf(t).line}</Link></>}</p>
          <h1>{(t !== null && FEAST[daysBetween(t, t).map((x) => x.day.slug).find((x) => FEAST[x]) ?? '']) || (now ? hello : 'Welcome.')}</h1>
          <figure>
            <blockquote>{v.bsb}</blockquote>
            <figcaption><Ref r={v.ref} t="bsb" /> Verse of the day</figcaption>
          </figure>
          <div className="row">
            <Link className="btn btn-sun" href="/read">Open the Bible</Link>
            <VerseImageButton className="btn btn-line" text={v.bsb} label={v.ref}>Share as a picture</VerseImageButton>
          </div>
        </div>
        <Dial />
      </div>
      <Basilica />
    </section>
  );
}

/** Four things to do today, each showing where the visitor is up to. */
export function Today() {
  const t = useToday();
  const { count, streak } = useWalk();
  const [plans] = useItems<PlanState>('plan:');
  const [quiz] = useItems<{ right: number; of: number }>('quiz:');
  const [last, setLast] = useState<{ href: string; label: string } | null>(null);
  useEffect(() => {
    try {
      const v = JSON.parse(localStorage.getItem('selah:last') || 'null');
      if (v?.href?.startsWith('/read/')) setLast(v);
    } catch {}
  }, []);
  const key = t === null ? '' : iso(t);
  const cur = Object.entries(plans).map(([id, s]) => ({ p: PLAN_BY_ID.get(id), s })).find((x) => x.p && x.s.done.length < x.p.days.length);
  const di = cur ? cur.p!.days.findIndex((_, i) => !cur.s.done.includes(i)) : 0;
  const q = quiz[key], qs = t === null ? 0 : streakOf((d) => !!quiz[d], t);
  const n = key ? count(key) : 0;
  return (
    <section className="wrap today" aria-label="Today">
      <Link href={cur ? `/plans/${cur.p!.id}` : last ? last.href : '/plans/start-here'}><Symbol s="book" size={72} /><span><b>{cur ? cur.p!.name : last ? 'Keep reading' : 'Start reading'}</b>{cur ? `Day ${di + 1}: ${cur.p!.days[di].slice(0, 2).join(', ')}` : last ? last.label : 'Seven short readings for beginners'}</span></Link>
      <Link href="/walk"><Symbol s="steps" size={72} /><span><b>My daily walk</b>{n ? `${n} of ${HABITS.length} done today` : streak ? `Keep your ${streak}-day streak going` : 'Six small habits'}</span></Link>
      <Link href="/quiz"><Symbol s="question" size={72} /><span><b>Bible quiz</b>{q ? `${q.right} out of ${q.of} today` : qs ? `Keep your ${qs}-day streak going` : 'Five new questions every day'}</span></Link>
      <Link href="/journal"><Symbol s="pen" size={72} /><span><b>Prayer list</b>Who will you pray for today?</span></Link>
    </section>
  );
}

export function AskBox() {
  const router = useRouter();
  const [q, setQ] = useState('');
  return (
    <form className="askbox" onSubmit={(e) => { e.preventDefault(); carry(q.trim()); router.push('/ask'); }}>
      <label htmlFor="home-q">Your question</label>
      <div><input id="home-q" value={q} maxLength={500} onChange={(e) => setQ(e.target.value)} placeholder="What does the Bible say about starting over?" /><button className="btn btn-sun" type="submit">Ask</button></div>
    </form>
  );
}
