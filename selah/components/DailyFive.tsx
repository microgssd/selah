'use client';

import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import { DAILIES, dailyFor } from '@/content/daily';
import { graceStreak } from '@/lib/habit';
import { fmt, iso, ymd } from '@/lib/church-year';
import { setItem, useItem, useItems } from '@/lib/store';
import { useToday } from './CalendarView';
import { Play } from './Player';
import Passage from './Passage';

export function useHabit() {
  const t = useToday();
  const [all, ready] = useItems<boolean>('habit:');
  const s = t === null ? { n: 0, grace: [] } : graceStreak((d) => !!all[d], t);
  return { t, all, ready, streak: s.n, grace: s.grace, total: Object.keys(all).length, done: t !== null && !!all[iso(t)] };
}
export const dailyTrack = (i: number) => ({ id: `daily-${i + 1}`, title: DAILIES[i].t, href: '/today', clips: [`daily-${i + 1}`], bed: 'pad' as const });

const STEPS = ['Be still', 'Listen', 'Think', 'Pray'];
/** One circle that grows and shrinks for four slow breaths. */
function Breathe({ onDone }: { onDone: () => void }) {
  const [n, setN] = useState(0);
  const cb = useRef(onDone);
  cb.current = onDone;
  useEffect(() => {
    if (!n) return;
    if (n > 8) return cb.current();
    const i = setTimeout(() => setN(n + 1), 4000);
    return () => clearTimeout(i);
  }, [n]);
  const going = n > 0 && n <= 8;
  return (
    <div className="breathe">
      <button type="button" className={going && n % 2 ? 'in' : ''} onClick={() => setN(going ? 0 : 1)} aria-label={going ? 'Stop' : 'Begin four slow breaths'}><span aria-live="polite">{!going ? 'Tap to begin' : n % 2 ? 'Breathe in' : 'Breathe out'}</span></button>
      <p>Four slow breaths. You are already in God’s presence.</p>
    </div>
  );
}

export default function DailyFive() {
  const { t, done, streak, grace } = useHabit();
  const key = t === null ? 'none' : iso(t);
  const [thought, setThought] = useItem<string>(`day:${key}`, '');
  const [step, setStep] = useState(0);
  const [again, setAgain] = useState(false);
  const head = useRef<HTMLHeadingElement>(null);
  const go = (n: number) => { setStep(n); setTimeout(() => head.current?.focus(), 0); };
  if (t === null) return <div className="five" aria-busy="true" style={{ minHeight: 520 }} />;
  const i = dailyFor(ymd(t).d), d = DAILIES[i];
  const finish = () => { setItem(`habit:${key}`, true); setItem(`walk:${key}:morning`, true); setAgain(false); };

  if (done && !again)
    return (
      <div className="five done">
        <p className="five-n" aria-label={`${streak} ${streak === 1 ? 'day' : 'days'} in a row`}><b>{streak}</b>{streak === 1 ? 'day' : 'days in a row'}</p>
        <h2>That’s today. Well done.</h2>
        <p>{grace.length ? 'A day you missed is covered by grace, so your row goes on.' : streak < 7 ? 'Come back tomorrow, at the same time and in the same place if you can.' : 'This is becoming part of who you are.'}</p>
        <div className="row"><button type="button" className="btn btn-sun" onClick={() => { setAgain(true); setStep(1); }}>Read it again</button><Link className="btn btn-line" href="/journeys">Go deeper with a journey</Link></div>
      </div>
    );
  return (
    <div className="five">
      <ol className="five-steps">{STEPS.map((s, n) => <li key={s}><button type="button" onClick={() => go(n)} aria-current={n === step ? 'step' : undefined} className={n < step ? 'past' : ''}>{s}</button></li>)}</ol>
      {step === 0 && <><h2 ref={head} tabIndex={-1}>{fmt(t)}</h2><Breathe onDone={() => go(1)} /><button type="button" className="btn btn-line" onClick={() => go(1)}>Go on</button></>}
      {step === 1 && (
        <>
          <h2 ref={head} tabIndex={-1}>{d.t}</h2>
          <Play track={dailyTrack(i)} className="btn btn-sun" label="Listen" />
          <div className="five-text"><Passage r={d.ref} /><p>{d.text}</p></div>
          <button type="button" className="btn btn-sun" onClick={() => go(2)}>Next</button>
        </>
      )}
      {step === 2 && (
        <>
          <h2 ref={head} tabIndex={-1}>{d.ask}</h2>
          <label className="field">Your answer, if you want to write one<textarea id="five-thought" rows={4} maxLength={1000} defaultValue={thought} key={key + (thought ? 1 : 0)} onBlur={(e) => e.target.value !== thought && setThought(e.target.value)} placeholder="Only you can see this" /></label>
          <button type="button" className="btn btn-sun" onClick={() => go(3)}>Next</button>
        </>
      )}
      {step === 3 && (
        <>
          <h2 ref={head} tabIndex={-1}>Pray</h2>
          <blockquote>{d.pray}</blockquote>
          <p>Add anything you want to say in your own words.</p>
          <button type="button" className="btn btn-sun" onClick={finish}>Amen</button>
        </>
      )}
    </div>
  );
}

/** The card on the home page: the first thing to do today. */
export function DailyCard() {
  const { t, done, streak } = useHabit();
  if (t === null) return <div className="daily-card" aria-busy="true" />;
  const i = dailyFor(ymd(t).d), d = DAILIES[i];
  return (
    <section className="daily-card" aria-labelledby="dc-h">
      <div>
        <p>{done ? 'Done for today' : 'Today’s five minutes'}{streak > 0 && ` · ${streak} ${streak === 1 ? 'day' : 'days'} in a row`}</p>
        <h2 id="dc-h">{d.t}</h2>
        <p className="dc-line">{done ? 'See you tomorrow. The rest of the day is his too.' : d.ask}</p>
      </div>
      <div className="row"><Link className="btn btn-primary" href="/today">{done ? 'See your path' : 'Begin'}</Link><Play track={dailyTrack(i)} className="btn btn-ghost" label="Listen" /></div>
    </section>
  );
}
