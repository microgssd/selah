'use client';

import Link from 'next/link';
import { iso, today, ymd } from '@/lib/church-year';
import { clock, mins, useHours, useReminders } from '@/lib/reminders';
import { setItem, useItem, useNow } from '@/lib/store';
import type { Hour } from '@/content/prayers';
import { PRAYER_BY_SLUG } from '@/content/prayers';
import Passage, { TranslationPicker, usePassage } from './Passage';
import { refClip } from '@/content/membership';
import Hear from './Hear';
import Symbol from './Symbol';

/** The four prayer times as rows: time, reminder switch and link. */
export function HourList() {
  const now = useNow();
  const hours = useHours();
  const [rem] = useReminders();
  const day = now ? iso(today(now)) : '';
  const m = now ? now.getHours() * 60 + now.getMinutes() : -1;
  const next = now ? [...hours].sort((a, b) => ((mins(a.at) - m + 1440) % 1440) - ((mins(b.at) - m + 1440) % 1440))[0].id : '';
  return (
    <ul className="hours">
      {hours.map((h) => <HourRow key={h.id} h={h} on={rem[h.id].on} next={h.id === next} day={day} />)}
    </ul>
  );
}
function HourRow({ h, on, next, day }: { h: Hour; on: boolean; next: boolean; day: string }) {
  const [done] = useItem<boolean>(`walk:${day}:${h.id}`, false);
  const save = (v: { on: boolean; at: string }) => setItem(`rem:${h.id}`, v);
  return (
    <li className={next ? 'next' : ''}>
      <Symbol s={h.symbol} size={64} />
      <div className="hour-name"><Link href={`/prayer/${h.id}`}>{h.name}</Link><p>{done ? 'Prayed today' : h.line}</p></div>
      <label className="time"><span className="sr-only">Time for {h.name}</span><input type="time" value={h.at} onChange={(e) => e.target.value && save({ on, at: e.target.value })} /></label>
      <label className="switch"><input type="checkbox" checked={on} onChange={(e) => save({ on: e.target.checked, at: h.at })} /><i aria-hidden="true" /><span>Remind me</span></label>
    </li>
  );
}

/** One prayer time, start to finish. Psalm and reading follow the day of the week. */
export function HourService({ h }: { h: Hour }) {
  const now = useNow(600_000);
  const n = now ? today(now) : null;
  if (n === null) return <div className="service"><p className="loading" aria-busy="true">Getting today’s prayer ready</p></div>;
  return <Service h={h} w={ymd(n).w} day={iso(n)} />;
}
function Service({ h, w, day }: { h: Hour; w: number; day: string }) {
  const psalm = usePassage(h.psalms[w]), read = usePassage(h.read[w]), open = usePassage(h.open);
  const [done, setDone] = useItem<boolean>(`walk:${day}:${h.id}`, false);
  const lord = PRAYER_BY_SLUG.get('lords-prayer')!.text;
  const say = (p: typeof psalm) => (p && p !== 'error' ? p.verses.map((v) => v.text) : []);
  const parts = [...say(open), ...say(psalm), 'A reading.', ...say(read), ...lord, ...h.collect, h.close];
  const track = { id: `service-${h.id}-${w}`, title: h.name, href: `/prayer/${h.id}`, clips: [`hour-${h.id}`, refClip(h.open), refClip(h.psalms[w]), refClip(h.read[w]), 'prayer-lords-prayer', `hour-${h.id}-end`] };
  return (
    <div className="service">
      <div className="service-bar"><TranslationPicker /><Hear track={track} parts={parts} label="Pray along by ear" /></div>
      <ol>
        <li><h2>Be still</h2><p>Take three slow breaths. You are already in God’s presence.</p></li>
        <li><h2>Open</h2><Passage r={h.open} /></li>
        <li><h2>Psalm</h2><Passage r={h.psalms[w]} /></li>
        <li><h2>Reading</h2><Passage r={h.read[w]} /><p className="hint">Stay quiet for a minute. What word stands out?</p></li>
        <li><h2>Your own prayers</h2><p>{h.id === 'morning' ? 'Offer God the day ahead: the people you will meet and the work you will do.' : h.id === 'midday' ? 'Pray for one person you have spoken to today.' : h.id === 'evening' ? 'Give thanks for three things. Pray for anyone who is ill, alone or in danger.' : 'Look back over the day. Say thank you, say sorry and let it go.'} <Link href="/journal">Open your prayer list</Link></p></li>
        <li><h2>The Lord’s Prayer</h2>{lord.map((x) => <p key={x} className="verse-text">{x}</p>)}</li>
        <li><h2>Closing prayer</h2>{h.collect.map((x) => <p key={x} className="verse-text">{x}</p>)}<p>{h.close}</p></li>
      </ol>
      <button type="button" className="btn btn-primary" onClick={() => setDone(!done)} aria-pressed={done}>{done ? 'Prayed today. Undo' : 'Mark as prayed'}</button>
    </div>
  );
}
export function HourTime({ id }: { id: Hour['id'] }) {
  const h = useHours().find((x) => x.id === id)!;
  return <>{clock(h.at)}</>;
}
