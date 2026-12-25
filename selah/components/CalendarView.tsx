'use client';

import Link from 'next/link';
import { useState } from 'react';
import { daysBetween, nextDate, DAY_BY_SLUG, type Dated } from '@/content/days';
import { dn, fmt, fromIso, iso, seasonOf, seasonsFor, today, ymd, type Day } from '@/lib/church-year';
import { useNow } from '@/lib/store';
import { ChevronLeft, ChevronRight } from './icons';
import Symbol from './Symbol';

export const away = (n: number) => (n === 0 ? 'Today' : n === 1 ? 'Tomorrow' : n < 14 ? `In ${n} days` : n < 60 ? `In ${Math.round(n / 7)} weeks` : `In ${Math.round(n / 30.4)} months`);

export function useToday(): Day | null {
  const now = useNow(60_000);
  return now ? today(now) : null;
}
/** "Saturday, March 27 · In 3 months" for a holy day's own page. */
export function NextDate({ slug }: { slug: string }) {
  const t = useToday();
  if (t === null) return <span className="when"> </span>;
  const n = nextDate(DAY_BY_SLUG.get(slug)!, t);
  return <span className="when">{fmt(n, { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' })}. {away(n - t)}.</span>;
}
export function DayRows({ items, t }: { items: Dated[]; t: Day | null }) {
  return (
    <ul className="dayrows">
      {items.map(({ day, n }) => (
        <li key={day.slug + n}>
          <Link href={`/days/${day.slug}`}>
            <span className="date"><b>{ymd(n).d}</b>{fmt(n, { month: 'short' })}</span>
            <Symbol s={day.symbol} size={54} className={`c-${day.colour}`} />
            <span className="what"><b>{day.name}</b><small>{day.short}</small></span>
            {t !== null && <span className="away">{away(n - t)}</span>}
          </Link>
        </li>
      ))}
    </ul>
  );
}
export function Upcoming({ count = 6 }: { count?: number }) {
  const t = useToday();
  if (t === null) return <div className="dayrows ghost" aria-busy="true" style={{ minHeight: count * 86 }} />;
  return <DayRows items={daysBetween(t, t + 200).slice(0, count)} t={t} />;
}

const FILL: Record<string, string> = { violet: '#8A63BE', white: '#F5C638', green: '#4F9A62', red: '#E8443F', rose: '#E88FA0', black: '#1D070C' };
/** The whole church year as one wheel, Advent to Advent, with today marked. */
function Wheel({ t }: { t: Day }) {
  const y = ymd(t).y, adv = seasonsFor(y).find((s) => s.id === 'advent')!;
  const start = t >= adv.from ? adv.from : seasonsFor(y - 1).find((s) => s.id === 'advent')!.from;
  const end = seasonsFor(ymd(start).y + 1).find((s) => s.id === 'advent')!.from;
  const all = [...seasonsFor(ymd(start).y).slice(-2), ...seasonsFor(ymd(start).y + 1).slice(1, -2)];
  const pt = (n: number, r: number) => { const a = ((n - start) / (end - start)) * 2 * Math.PI; return `${(200 + r * Math.sin(a)).toFixed(1)} ${(200 - r * Math.cos(a)).toFixed(1)}`; };
  const arc = (a: number, b: number) => { const big = (b - a) / (end - start) > 0.5 ? 1 : 0; return `M${pt(a, 188)}A188 188 0 ${big} 1 ${pt(b, 188)}L${pt(b, 134)}A134 134 0 ${big} 0 ${pt(a, 134)}Z`; };
  const now = seasonOf(t);
  const [mx, my] = pt(t + 0.5, 161).split(' ');
  return (
    <figure className="wheel">
      <svg viewBox="0 0 400 400" role="img" aria-label={`The church year. Today is ${now.line}.`}>
        {all.map((s) => <path key={s.id} d={arc(s.from, s.to + 1)} fill={FILL[s.colour]} stroke="#7B1424" strokeWidth="3"><title>{s.name}</title></path>)}
        <circle cx={mx} cy={my} r="19" fill="#FFFFFF" stroke="#7B1424" strokeWidth="4" /><circle cx={mx} cy={my} r="7" fill="#C8102E" />
      </svg>
      <figcaption><b>{now.name}</b><span>{fmt(t, { month: 'long', day: 'numeric' })}</span></figcaption>
    </figure>
  );
}
export function SeasonPanel() {
  const t = useToday();
  if (t === null) return <div className="season" aria-busy="true"><div className="wheel" /></div>;
  const s = seasonOf(t);
  return (
    <div className="season">
      <Wheel t={t} />
      <div>
        <h2>{s.line}</h2>
        <p>{s.about} {s.name} runs until {fmt(s.to, { month: 'long', day: 'numeric' })}.</p>
        <ul className="legend">
          {[['violet', 'Waiting and turning back: Advent, Lent'], ['white', 'Joy: Christmas, Easter'], ['green', 'Growing: the ordinary weeks'], ['red', 'Holy Week, the Spirit and the martyrs']].map(([c, x]) => <li key={c}><i style={{ background: FILL[c] }} />{x}</li>)}
        </ul>
      </div>
    </div>
  );
}

export default function CalendarView() {
  const t = useToday();
  const [pick, setPick] = useState<{ y: number; m: number } | null>(null);
  const [sel, setSel] = useState<Day | null>(null);
  const [range, setRange] = useState<{ a: string; b: string } | null>(null);
  if (t === null) return <div className="loading" aria-busy="true" style={{ minHeight: 600 }}>Opening the calendar</div>;
  const { y, m } = pick ?? ymd(t);
  const first = dn(y, m, 1), len = dn(m === 12 ? y + 1 : y, m === 12 ? 1 : m + 1, 1) - first, lead = ymd(first).w;
  const inMonth = daysBetween(first, first + len - 1);
  const go = (d: number) => { const x = new Date(Date.UTC(y, m - 1 + d, 1)); setPick({ y: x.getUTCFullYear(), m: x.getUTCMonth() + 1 }); setSel(null); };
  const shown = sel ? inMonth.filter((x) => x.n === sel) : inMonth;
  const r = range ?? { a: iso(t), b: iso(t + 60) };
  const list = r.a && r.b && fromIso(r.b) >= fromIso(r.a) ? daysBetween(fromIso(r.a), Math.min(fromIso(r.b), fromIso(r.a) + 1100)) : [];
  return (
    <>
      <div className="cal">
        <section className="month">
          <div className="month-bar">
            <button type="button" className="icon-btn" onClick={() => go(-1)} aria-label="Previous month"><ChevronLeft /></button>
            <h2 aria-live="polite">{fmt(first, { month: 'long', year: 'numeric' })}</h2>
            <button type="button" className="icon-btn" onClick={() => go(1)} aria-label="Next month"><ChevronRight /></button>
            {pick && (pick.y !== ymd(t).y || pick.m !== ymd(t).m) && <button type="button" className="btn btn-ghost" onClick={() => { setPick(null); setSel(null); }}>Today</button>}
          </div>
          <div className="grid" role="group" aria-label={fmt(first, { month: 'long', year: 'numeric' })}>
            {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map((d) => <span key={d} className="dow">{d}</span>)}
            {Array.from({ length: lead }, (_, i) => <span key={`l${i}`} />)}
            {Array.from({ length: len }, (_, i) => {
              const n = first + i, d = inMonth.filter((x) => x.n === n), s = seasonOf(n);
              return (
                <button key={n} type="button" className={`cell s-${s.colour}${n === t ? ' is-today' : ''}${d[0]?.day.major ? ' major' : ''}`} aria-pressed={sel === n} onClick={() => setSel(sel === n ? null : n)} aria-label={`${fmt(n)}. ${s.line}. ${d.map((x) => x.day.name).join(', ')}`}>
                  <span>{i + 1}</span>
                  {d[0] && <Symbol s={d[0].day.symbol} size="100%" />}
                </button>
              );
            })}
          </div>
        </section>
        <section className="month-list">
          <h2>{sel ? fmt(sel) : `In ${fmt(first, { month: 'long' })}`}</h2>
          {sel && <p>{seasonOf(sel).line}</p>}
          {shown.length ? <DayRows items={shown} t={null} /> : <p>{sel ? 'No special day here. An ordinary day is a good day to pray.' : 'No holy days this month. Pick any date to see its season.'}</p>}
        </section>
      </div>
      <section className="range">
        <h2>Plan ahead</h2>
        <div className="row">
          <label>From <input type="date" value={r.a} onChange={(e) => setRange({ ...r, a: e.target.value })} /></label>
          <label>to <input type="date" value={r.b} onChange={(e) => setRange({ ...r, b: e.target.value })} /></label>
          <span aria-live="polite">{list.length} {list.length === 1 ? 'day' : 'days'}</span>
        </div>
        {list.length ? <DayRows items={list} t={t} /> : <p>No holy days in these dates. Try a longer range.</p>}
      </section>
    </>
  );
}
