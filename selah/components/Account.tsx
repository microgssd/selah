'use client';

import Link from 'next/link';
import { useState } from 'react';
import { JOURNEY_BY_ID } from '@/content/journeys';
import { MEMBER_PLANS } from '@/content/membership';
import { PLAN_BY_ID, type PlanState } from '@/content/plans';
import { ACCOUNTS, deleteAccount, setName, signOut, useSession } from '@/lib/auth-client';
import { BOOKS } from '@/lib/books';
import { iso } from '@/lib/church-year';
import { MEDALS } from '@/lib/habit';
import { useMember } from '@/lib/member';
import { IS_APP } from '@/lib/platform';
import { useItems } from '@/lib/store';
import { useHabit } from './DailyFive';
import Symbol from './Symbol';
import VoicePick from './VoicePick';

const CHAPTERS = BOOKS.reduce((a, b) => a + b.chapters, 0);
/** A ring that fills with gold. */
function Ring({ part, children }: { part: number; children: React.ReactNode }) {
  const r = 54, c = 2 * Math.PI * r;
  return <span className="ring"><svg viewBox="0 0 128 128" aria-hidden="true"><circle cx="64" cy="64" r={r} /><circle cx="64" cy="64" r={r} className="on" style={{ opacity: part > 0 ? 1 : 0 }} strokeDasharray={`${Math.max(0, Math.min(1, part)) * c} ${c}`} /></svg><b>{children}</b></span>;
}
const list = (x: unknown) => (Array.isArray(x) ? x : []);

export function useProgress() {
  const { t, all, streak, total, ready } = useHabit();
  const [read] = useItems<string>('read:'), [plans] = useItems<PlanState>('plan:'), [jour] = useItems<boolean>('jour:'), [quiz] = useItems<{ right: number; of: number }>('quiz:'), [mem] = useItems<unknown>('mem:'), [pray] = useItems<{ answered?: string }>('pray:'), [hl] = useItems<number[]>('hl:'), [walk] = useItems<boolean>('walk:');
  const q = Object.values(quiz).reduce((a, x) => ({ right: a.right + (x.right || 0), of: a.of + (x.of || 0) }), { right: 0, of: 0 });
  return { t, all, streak, total, ready, read: Object.keys(read), plans, jour: Object.keys(jour), quiz: q, mem: Object.keys(mem).length, pray: Object.keys(pray).length, answered: Object.values(pray).filter((p) => p?.answered).length, marks: Object.values(hl).reduce((a, x) => a + list(x).length, 0), walk: Object.keys(walk).length };
}

export default function Account() {
  const p = useProgress(), me = useMember(), { data } = useSession(), user = data?.user;
  const [edit, setEdit] = useState(false), [msg, setMsg] = useState(''), [sure, setSure] = useState(false), [busy, setBusy] = useState(false);
  if (p.t === null || !p.ready) return <div className="wrap body" style={{ minHeight: 700 }} aria-busy="true" />;
  const t = p.t, days = Array.from({ length: 28 }, (_, i) => iso(t - 27 + i)), books = new Set(p.read.map((k) => k.split('.')[0]));
  const next = MEDALS.find((m) => m.at > p.total), last = MEDALS.filter((m) => m.at <= p.total).at(-1);
  const plans = Object.entries(p.plans).map(([id, s]) => ({ p: PLAN_BY_ID.get(id), n: list(s.done).length })).filter((x) => x.p);
  const jour = Object.entries(p.jour.reduce<Record<string, number>>((a, k) => { const id = k.split(':')[0]; a[id] = (a[id] ?? 0) + 1; return a; }, {})).map(([id, n]) => ({ j: JOURNEY_BY_ID.get(id), n })).filter((x) => x.j);
  const nums: [number | string, string, string][] = [[p.quiz.of ? `${Math.round((p.quiz.right / p.quiz.of) * 100)}%` : 0, 'quiz answers right', '/quiz'], [p.mem, 'verses known by heart', '/memorize'], [p.pray, 'people and needs prayed for', '/journal'], [p.answered, 'prayers answered', '/journal'], [p.marks, 'verses highlighted', '/read'], [p.walk, 'small habits kept', '/walk']];
  return (
    <>
      <section className="me-top">
        <div className="wrap">
          <div className="me-who">
            <span className="me-pic">{user?.image ? <img src={user.image} alt="" referrerPolicy="no-referrer" /> : (user?.name || user?.email || 'S')[0].toUpperCase()}</span>
            <div>
              {edit ? (
                <form className="row" onSubmit={async (e) => { e.preventDefault(); const n = String(new FormData(e.currentTarget).get('name')).trim().slice(0, 60); if (!n) return; const x = await setName(n).catch(() => 'We couldn’t save your name.'); setMsg(x ?? ''); if (!x) setEdit(false); }}><label className="sr-only" htmlFor="me-name">Your name</label><input id="me-name" name="name" defaultValue={user?.name ?? ''} maxLength={60} autoFocus /><button className="btn btn-primary small" type="submit">Save</button></form>
              ) : <h1>{user ? user.name || 'My progress' : 'My progress'}</h1>}
              <p>{user ? <>{user.email} {!edit && <button type="button" className="back-link" onClick={() => setEdit(true)}>Change name</button>}</> : ACCOUNTS ? 'Saved on this device only.' : 'Saved on this device.'}</p>
            </div>
            <Link className={`btn small ${me.member ? 'btn-primary' : 'btn-ghost'}`} href={me.member ? '/benefits' : '/membership'}>{me.member ? `Selah Plus, ${MEMBER_PLANS.find((x) => x.id === me.plan)?.name ?? 'member'}` : 'Free plan'}</Link>
          </div>
          {!user && ACCOUNTS && <div className="me-in"><p><b>Don’t lose this.</b> Sign in, and everything below follows you to every device and the app.</p><Link className="btn btn-primary" href="/login">Sign in or join</Link></div>}
        </div>
      </section>
      <div className="wrap body me">
        <section className="me-main">
          <Link href="/today" className="me-days">
            <Ring part={next ? (p.total - (last?.at ?? 0)) / (next.at - (last?.at ?? 0)) : 1}>{p.total}</Ring>
            <span><b>{p.total === 1 ? 'day' : 'days'} with God</b>{p.streak ? `${p.streak} in a row. ` : 'Your first five minutes are waiting. '}{next ? `${next.at - p.total} more to “${next.name}”.` : 'You have reached every milestone.'}</span>
          </Link>
          <Link href="/read" className="me-days">
            <Ring part={p.read.length / CHAPTERS}>{p.read.length}</Ring>
            <span><b>{p.read.length === 1 ? 'chapter' : 'chapters'} read</b>{p.read.length ? `From ${books.size} of the 66 books. The whole Bible has ${CHAPTERS.toLocaleString('en-US')} chapters.` : 'Read to the end of a chapter and it is counted here.'}</span>
          </Link>
        </section>
        <section>
          <h2 className="sub">The last four weeks</h2>
          <ul className="me-month" aria-label={`${days.filter((d) => p.all[d]).length} of the last 28 days`}>{days.map((d) => <li key={d} className={p.all[d] ? 'on' : d === iso(t) ? 'now' : ''}><span className="sr-only">{d}{p.all[d] ? ', done' : ''}</span>{Number(d.slice(8))}</li>)}</ul>
        </section>
        <section>
          <h2 className="sub">Milestones</h2>
          <ul className="me-medals">{MEDALS.map((m) => <li key={m.at} className={p.total >= m.at ? 'on' : ''}><Symbol s={m.symbol} size={64} /><b>{m.name}</b><small>{m.at === 1 ? '1 day' : `${m.at} days`}</small></li>)}</ul>
        </section>
        {plans.length + jour.length > 0 && (
          <section>
            <h2 className="sub">On the way</h2>
            <ul className="me-bars">
              {plans.map(({ p: x, n }) => <li key={x!.id}><Link href={`/plans/${x!.id}`}><b>{x!.name}</b><span>{n} of {x!.days.length} days</span><i style={{ ['--p' as string]: `${(n / x!.days.length) * 100}%` }} /></Link></li>)}
              {jour.map(({ j, n }) => <li key={j!.id}><Link href={`/journeys/${j!.id}`}><b>{j!.name}</b><span>{n} of {j!.days} days</span><i style={{ ['--p' as string]: `${(n / j!.days) * 100}%` }} /></Link></li>)}
            </ul>
          </section>
        )}
        <section>
          <h2 className="sub">Everything else</h2>
          <ul className="me-nums">{nums.map(([n, x, h]) => <li key={x}><Link href={h}><b>{n}</b>{x}</Link></li>)}</ul>
        </section>
        <section><h2 className="sub">The voice you hear</h2><VoicePick /></section>
        {IS_APP && <section><h2 className="sub">More</h2><ul className="me-more">{([['/benefits', 'Member benefits', 'crown'], ['/offline', 'Saved for offline', 'ark'], ['/reminders', 'Reminders', 'bell'], ['/donate', 'Support Selah', 'heart'], ['/about', 'About Selah', 'cross'], ['/privacy', 'Privacy', 'key']] as const).map(([h, n, s]) => <li key={h}><Link href={h}><Symbol s={s} size={46} />{n}</Link></li>)}</ul></section>}
        {user && (
          <section className="me-end">
            <h2 className="sub">Your account</h2>
            <div className="row">
              <Link className="btn btn-ghost" href="/membership">Membership</Link>
              <button type="button" className="btn btn-ghost" onClick={async () => { await signOut(); location.reload(); }}>Sign out</button>
              {!sure ? <button type="button" className="back-link" onClick={() => setSure(true)}>Delete my account</button> : null}
            </div>
            {sure && <div className="me-sure" role="alertdialog" aria-label="Delete my account"><p><b>Delete your account for good?</b> Your progress, highlights, notes and prayers are removed from our servers and from this device. This can’t be undone.</p><div className="row"><button type="button" className="btn btn-primary" disabled={busy} onClick={async () => { setBusy(true); const e = await deleteAccount().catch(() => 'We couldn’t delete your account. Please try again.'); setBusy(false); if (e) return setMsg(e); try { localStorage.removeItem('selah:data'); } catch {} location.reload(); }}>Yes, delete everything</button><button type="button" className="btn btn-ghost" onClick={() => setSure(false)}>Keep my account</button></div></div>}
          </section>
        )}
        {msg && <p className="care" role="status">{msg}</p>}
      </div>
    </>
  );
}
