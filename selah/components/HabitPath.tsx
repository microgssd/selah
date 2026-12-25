'use client';

import Link from 'next/link';
import { useState } from 'react';
import { MEDALS, PATH } from '@/lib/habit';
import { fmt, fromIso, iso, ymd } from '@/lib/church-year';
import { useMember } from '@/lib/member';
import { clock } from '@/lib/reminders';
import { setItem, useItem, useItems } from '@/lib/store';
import { useHabit } from './DailyFive';
import Symbol from './Symbol';

const CUES = ['I pour my coffee', 'I brush my teeth', 'I sit down on the train', 'I drop the kids off', 'I eat lunch', 'I get into bed'];

/** A plan of the form "after X, I will Y", tied to something the person already does. */
function Cue() {
  const [cue, setCue] = useItem<{ after: string; at: string } | null>('set:cue', null);
  const [edit, setEdit] = useState(false);
  const [after, setAfter] = useState(''), [at, setAt] = useState('07:15');
  if (cue && !edit)
    return (
      <section className="cue">
        <h2>Your plan</h2>
        <p className="cue-plan">After {cue.after}, I will pray for five minutes.</p>
        <p>Selah will remind you at {clock(cue.at)}. <Link href="/reminders">Send it to your phone’s calendar</Link></p>
        <button type="button" className="btn btn-ghost small" onClick={() => { setAfter(cue.after); setAt(cue.at); setEdit(true); }}>Change it</button>
      </section>
    );
  return (
    <form className="cue" onSubmit={(e) => { e.preventDefault(); const a = after.trim().replace(/^after\s+/i, '').replace(/[.,]+$/, ''); if (!a) return; setCue({ after: a, at }); setItem('rem:daily', { on: true, at }); setEdit(false); }}>
      <h2>Make a plan</h2>
      <p>Habits stick when they follow something you already do. Finish the sentence: after…</p>
      <div className="chips">{CUES.map((c) => <button key={c} type="button" className="chip" aria-pressed={after === c} onClick={() => setAfter(c)}>{c}</button>)}</div>
      <div className="row"><label className="field">Or in your own words<input id="cue-after" value={after} maxLength={80} onChange={(e) => setAfter(e.target.value)} placeholder="I feed the dog" /></label><label className="field cue-time">Around<input id="cue-at" type="time" value={at} onChange={(e) => e.target.value && setAt(e.target.value)} /></label></div>
      <button type="submit" className="btn btn-primary" disabled={!after.trim()}>Save my plan</button>
    </form>
  );
}

function Month() {
  const { t, all } = useHabit();
  const me = useMember();
  const [walk] = useItems<boolean>('walk:'), [quiz] = useItems<{ right: number; of: number }>('quiz:'), [days] = useItems<string>('day:'), [asks] = useItems<{ done?: number | string | null }>('pray:'), [jour] = useItems<boolean>('jour:');
  if (t === null) return null;
  const m = iso(t).slice(0, 7), name = fmt(t, { month: 'long' }), inM = (o: Record<string, unknown>) => Object.keys(o).filter((k) => k.startsWith(m)).length;
  const thoughts = Object.entries(days).filter(([k, v]) => k.startsWith(m) && v).sort(([a], [b]) => (a < b ? 1 : -1));
  const rows: [number, string][] = [[inM(all), 'daily sessions'], [inM(walk), 'small habits kept'], [Object.values(jour).length, 'journey days finished'], [Object.keys(asks).length, 'people and needs prayed for'], [inM(quiz), 'quizzes played']];
  return (
    <section className="month-with">
      <h2>Your {name} with God</h2>
      {me.member ? (
        <>
          <dl>{rows.map(([n, x]) => <div key={x}><dt>{x}</dt><dd>{n}</dd></div>)}</dl>
          <h3>What you wrote</h3>
          {thoughts.length ? <ul className="thoughts">{thoughts.map(([k, v]) => <li key={k}><small>{fmt(fromIso(k), { month: 'long', day: 'numeric' })}</small>{v}</li>)}</ul> : <p>Your answers from the Daily Five will gather here.</p>}
        </>
      ) : <p>Members can look back on each month: the days they prayed, and everything they wrote. <Link href="/membership">See Selah Plus</Link></p>}
    </section>
  );
}

export default function HabitPath() {
  const { t, all, streak, grace, total, ready } = useHabit();
  if (t === null || !ready) return <div style={{ minHeight: 600 }} aria-busy="true" />;
  const next = MEDALS.find((m) => m.at > total), base = Math.floor(Math.max(0, total - 1) / PATH) * PATH;
  const week = Array.from({ length: 7 }, (_, i) => t - 6 + i);
  return (
    <>
      <section className="path">
        <div>
          <h2>{total === 0 ? 'Your path starts here' : `${total} ${total === 1 ? 'day' : 'days'} with God`}</h2>
          <p>In one study, a new daily habit took about {PATH} days on average to feel automatic. For some people it took 18 days, for others many months. Each day you finish lights a stone, and a lit stone never goes out.</p>
          <ul className="week" aria-label="The last seven days">{week.map((d) => { const on = !!all[iso(d)], g = grace.includes(d); return <li key={d} className={on ? 'on' : g ? 'grace' : d === t ? 'open' : ''}><b>{fmt(d, { weekday: 'short' })}</b><i aria-label={on ? 'Done' : g ? 'Covered by grace' : d === t ? 'Today, still open' : 'Missed'} /></li>; })}</ul>
          <p className="hint">{streak ? `${streak} ${streak === 1 ? 'day' : 'days'} in a row. ` : ''}Miss one day in a week, and grace covers it.</p>
        </div>
        <ol className="stones" aria-label={`${total - base} of ${PATH} stones lit`}>{Array.from({ length: PATH }, (_, i) => <li key={i} className={`${i < total - base ? 'on' : ''}${MEDALS.some((m) => m.at === base + i + 1) ? ' mile' : ''}`} />)}</ol>
      </section>
      <section className="medal-row">
        <h2>{next ? `${next.at - total} more ${next.at - total === 1 ? 'day' : 'days'} to “${next.name}”` : 'You have reached every milestone'}</h2>
        <ul>{MEDALS.map((m) => <li key={m.at} className={total >= m.at ? 'on' : ''}><Symbol s={m.symbol} size={76} /><b>{m.name}</b><small>{m.at === 1 ? '1 day' : `${m.at} days`}</small></li>)}</ul>
      </section>
      <div className="two-up"><Cue /><Month key={ymd(t).m} /></div>
    </>
  );
}
