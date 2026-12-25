'use client';

import Link from 'next/link';
import { PLANS, PLAN_BY_ID, type PlanState } from '@/content/plans';
import { fmt, fromIso, iso } from '@/lib/church-year';
import { useItem, useItems } from '@/lib/store';
import { useToday } from './CalendarView';
import { useTranslation } from './Passage';
import Ref from './Ref';
import Symbol from './Symbol';

export function PlanList() {
  const [saved] = useItems<PlanState>('plan:');
  const active = PLANS.filter((p) => saved[p.id]);
  const row = (p: (typeof PLANS)[number]) => {
    const s = saved[p.id], pct = s ? Math.round((s.done.length / p.days.length) * 100) : 0;
    return (
      <li key={p.id}>
        <Link href={`/plans/${p.id}`}>
          <Symbol s={p.symbol} size={76} />
          <span><b>{p.name}</b><small>{p.short}</small>{s && <span className="track"><i style={{ width: `${pct}%` }} /></span>}</span>
          <em>{s ? `${pct}%` : `${p.days.length} days`}</em>
        </Link>
      </li>
    );
  };
  return (
    <>
      {active.length > 0 && <><h2 className="sub">Your plans</h2><ul className="rows">{active.map(row)}</ul></>}
      <h2 className="sub">{active.length ? 'More plans' : 'Pick a plan'}</h2>
      <ul className="rows">{PLANS.filter((p) => !saved[p.id]).map(row)}</ul>
    </>
  );
}

export function PlanView({ id }: { id: string }) {
  const p = PLAN_BY_ID.get(id)!;
  const t = useToday();
  const [tr] = useTranslation();
  const [s, set, ready] = useItem<PlanState | null>(`plan:${id}`, null);
  if (t === null || !ready) return <p className="loading" aria-busy="true">Opening your plan</p>;
  const next = s ? p.days.findIndex((_, i) => !s.done.includes(i)) : 0;
  const due = s ? t - fromIso(s.start) : 0;
  const mark = (i: number) => set({ start: s?.start ?? iso(t), done: s?.done.includes(i) ? s.done.filter((x) => x !== i) : [...(s?.done ?? []), i].sort((a, b) => a - b) });
  const behind = s && next >= 0 ? due - next : 0;
  return (
    <div className="plan">
      {next < 0 ? (
        <section className="plan-now"><h2>You finished it</h2><p>All {p.days.length} days. Well done. Give thanks, and pick another when you are ready.</p><Link className="btn btn-sun" href="/plans">Choose another plan</Link></section>
      ) : (
        <section className="plan-now">
          <h2>Day {next + 1} of {p.days.length}</h2>
          <p>{!s ? 'Start today and read at your own pace.' : behind > 1 ? 'You have missed a few days, and that is fine. Pick up here, or move the start date.' : `Started ${fmt(fromIso(s.start), { month: 'long', day: 'numeric' })}.`}</p>
          <ul className="reads">{p.days[next].map((r) => <li key={r}><Ref r={r} t={tr} /></li>)}</ul>
          <div className="row">
            {s ? <button type="button" className="btn btn-sun" onClick={() => mark(next)}>Mark day {next + 1} as read</button> : <button type="button" className="btn btn-sun" onClick={() => set({ start: iso(t), done: [] })}>Start this plan</button>}
            {behind > 1 && <button type="button" className="btn btn-line" onClick={() => set({ ...s!, start: iso(t - next) })}>Move my start date</button>}
          </div>
        </section>
      )}
      <ol className="days">
        {p.days.map((d, i) => {
          const on = !!s?.done.includes(i);
          return (
            <li key={i} className={on ? 'on' : i === next ? 'next' : ''}>
              <label><input type="checkbox" checked={on} onChange={() => mark(i)} /><b>{s ? fmt(fromIso(s.start) + i, { month: 'short', day: 'numeric' }) : `Day ${i + 1}`}</b></label>
              <span>{d.map((r) => <Ref key={r} r={r} t={tr} />)}</span>
            </li>
          );
        })}
      </ol>
      {s && <button type="button" className="back-link" onClick={() => window.confirm('Stop this plan and clear its progress?') && set(null)}>Stop this plan</button>}
    </div>
  );
}
