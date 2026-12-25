'use client';

import { fmt, iso, ymd } from '@/lib/church-year';
import { setItem, useItem, useItems } from '@/lib/store';
import { useToday } from './CalendarView';
import { streakOf } from './Quiz';
import Symbol, { type SymbolId } from './Symbol';

export const HABITS: { id: string; name: string; line: string; symbol: SymbolId }[] = [
  { id: 'morning', name: 'Pray in the morning', line: 'Even one minute counts', symbol: 'sunrise' },
  { id: 'read', name: 'Read the Bible', line: 'A verse, a chapter or your plan', symbol: 'book' },
  { id: 'thanks', name: 'Give thanks', line: 'Name three good things', symbol: 'heart' },
  { id: 'serve', name: 'Do one kind thing', line: 'Seen or unseen', symbol: 'water' },
  { id: 'rest', name: 'Be quiet for five minutes', line: 'No phone, no noise', symbol: 'dove' },
  { id: 'night', name: 'Pray at night', line: 'Hand the day back', symbol: 'moon' },
];

export function useWalk() {
  const t = useToday();
  const [all] = useItems<boolean>('walk:');
  const count = (d: string) => HABITS.filter((h) => all[`${d}:${h.id}`]).length;
  return { t, all, count, streak: t === null ? 0 : streakOf((d) => count(d) > 0, t) };
}

export default function Walk() {
  const { t, all, count, streak } = useWalk();
  const [note, setNote] = useItem<string>(t === null ? 'note:none' : `note:day:${iso(t)}`, '');
  if (t === null) return <p className="loading" aria-busy="true" style={{ minHeight: 500 }}>Opening today</p>;
  const day = iso(t), n = count(day);
  const start = t - ymd(t).w - 7 * 11; // twelve weeks, Sunday to Saturday
  return (
    <div className="split walk">
      <section>
        <h2>{fmt(t)}</h2>
        <ul className="habits">
          {HABITS.map((h) => {
            const on = !!all[`${day}:${h.id}`];
            return <li key={h.id}><button type="button" aria-pressed={on} onClick={() => setItem(`walk:${day}:${h.id}`, on ? null : true)}><Symbol s={h.symbol} size={58} /><span><b>{h.name}</b><small>{on ? 'Done' : h.line}</small></span></button></li>;
          })}
        </ul>
        <label className="field">Thank you, God, for<textarea rows={3} defaultValue={note} key={day + (note ? 1 : 0)} onBlur={(e) => e.target.value !== note && setNote(e.target.value)} placeholder="Three things from today" /></label>
      </section>
      <section>
        <div className="big"><b>{streak}</b><span>{streak === 1 ? 'day walking' : 'days walking'} in a row</span></div>
        <p>{n === HABITS.length ? 'All of today’s habits are done. Rest well.' : streak ? 'One habit a day keeps the streak alive.' : 'Tick one thing today to begin.'}</p>
        <div className="heat" role="img" aria-label={`Your last twelve weeks. ${Array.from({ length: 84 }, (_, i) => count(iso(start + i))).filter(Boolean).length} active days.`}>
          {Array.from({ length: 84 }, (_, i) => { const d = start + i, c = count(iso(d)); return <i key={d} title={d <= t ? `${fmt(d, { month: 'short', day: 'numeric' })}: ${c} of ${HABITS.length}` : undefined} className={d > t ? 'later' : d === t ? 'now' : ''} style={{ ['--k' as string]: c / HABITS.length }} />; })}
        </div>
        <p className="hint">The last twelve weeks. A missed day is not a failure. Grace is new every morning.</p>
      </section>
    </div>
  );
}
