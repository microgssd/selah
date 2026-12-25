'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import { JOURNEYS, JOURNEY_BY_ID, type Journey } from '@/content/journeys';
import { dayFree } from '@/content/membership';
import { askToJoin, useMember } from '@/lib/member';
import { loadDay, MemberOnly } from '@/lib/platform';
import { setItem, useItems } from '@/lib/store';
import Passage from './Passage';
import { LockIcon, Play } from './Player';
import { seconds, minutes } from '@/lib/player';
import Symbol from './Symbol';

const useDone = (id: string) => { const [d] = useItems<boolean>(`jour:${id}:`); return d; };

function Card({ j }: { j: Journey }) {
  const done = Object.keys(useDone(j.id)).length;
  return <li><Link href={`/journeys/${j.id}`}><Symbol s={j.symbol} size="100%" /><b>{j.name}</b><small>{j.short}</small><em>{done ? `${done} of ${j.days} days done` : `${j.days} days`}</em>{done > 0 && <span className="track"><i style={{ width: `${(done / j.days) * 100}%` }} /></span>}</Link></li>;
}
export function JourneyList() {
  return <ul className="jour-list">{JOURNEYS.map((j) => <Card key={j.id} j={j} />)}</ul>;
}

export function JourneyDays({ id }: { id: string }) {
  const j = JOURNEY_BY_ID.get(id)!, done = useDone(id), me = useMember();
  const next = j.titles.findIndex((_, i) => !done[i + 1]);
  return (
    <>
      <p className="lead">{j.about}</p>
      {next >= 0 ? <Link className="btn btn-primary" href={`/journeys/${id}/${next + 1}`}>{next ? `Go on with day ${next + 1}` : 'Begin day 1'}</Link> : <p className="care">You have finished this journey. You can walk it again whenever you like.</p>}
      <ol className="jour-days">
        {j.titles.map((t, i) => {
          const n = i + 1, locked = !me.member && !dayFree(id, n);
          return <li key={n} className={done[n] ? 'done' : ''}><Link href={`/journeys/${id}/${n}`} onClick={(e) => { if (locked && me.ready) { e.preventDefault(); askToJoin(`Day ${n} of ${j.name}`); } }}><i>{done[n] ? '✓' : n}</i><b>{t}</b><small>{locked ? <><LockIcon /><span className="sr-only">Part of Selah Plus</span></> : minutes(seconds([`${id}-${n}`]) || 90)}</small></Link></li>;
        })}
      </ol>
    </>
  );
}

export function JourneyDay({ id, n }: { id: string; n: number }) {
  const j = JOURNEY_BY_ID.get(id)!, done = useDone(id), me = useMember(), router = useRouter();
  const [d, set] = useState<{ ref: string; text: string; act: string } | 'locked' | 'error' | null>(null);
  useEffect(() => {
    let live = true;
    set(null);
    loadDay(id, n).then((x) => live && set(x), (e) => live && set(e instanceof MemberOnly ? 'locked' : 'error'));
    return () => { live = false; };
  }, [id, n, me.member]);
  if (d === null) return <p className="loading" aria-busy="true" style={{ minHeight: 400 }}>Opening day {n}</p>;
  if (d === 'error') return <p>We couldn’t open this day. Check your connection and try again.</p>;
  if (d === 'locked') return <div className="locked"><Symbol s="key" size={96} /><h2>This day is part of Selah Plus</h2><p>The first {j.free} days of {j.name} are free. Members can walk all {j.days}, with every other journey.</p><Link className="btn btn-primary" href="/membership">See the plans</Link></div>;
  const last = n >= j.days;
  return (
    <div className="jour-day">
      <Play track={{ id: `${id}-${n}`, title: j.titles[n - 1], href: `/journeys/${id}/${n}`, clips: [`${id}-${n}`], bed: 'pad' }} big />
      <Passage r={d.ref} />
      <p className="jour-text">{d.text}</p>
      <aside><h2>Today</h2><p>{d.act}</p></aside>
      <div className="row">
        <button type="button" className="btn btn-primary" onClick={() => { setItem(`jour:${id}:${n}`, true); router.push(`/journeys/${id}`); }}>{done[n] ? 'Done. Back to the journey' : 'Finish day ' + n}</button>
        {!last && <Link href={`/journeys/${id}/${n + 1}`}>Tomorrow: {j.titles[n]}</Link>}
      </div>
    </div>
  );
}
