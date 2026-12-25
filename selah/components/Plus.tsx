'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { COMPARE, FAMILY_SEATS, MEMBER_PLANS, money, TRIAL_DAYS, type PlanId } from '@/content/membership';
import { openSignIn } from '@/lib/auth-client';
import { refreshMember, useMember } from '@/lib/member';
import { manage, PREVIEW, saveFamily, setPreviewMember, startCheckout } from '@/lib/platform';
import Symbol from './Symbol';

const on = (t: number) => new Date(t).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' });

function Mine() {
  const me = useMember();
  const [msg, setMsg] = useState(''), [sure, setSure] = useState(false), [busy, setBusy] = useState(false), [emails, setEmails] = useState('');
  useEffect(() => setEmails(me.family.join('\n')), [me.family]);
  const run = async (f: () => Promise<string>) => { setBusy(true); setMsg(''); try { setMsg(await f()); } catch { setMsg('Something went wrong. Please try again.'); } setBusy(false); };
  const plan = MEMBER_PLANS.find((p) => p.id === me.plan);
  return (
    <section className="mine">
      <Symbol s="crown" size={104} />
      <div>
        <h2>You’re a member. Thank you.</h2>
        <p>{plan?.name} plan.{me.until ? me.status === 'trialing' ? ` Your free trial ends on ${on(me.until)}.` : me.status === 'ending' ? ` Your membership ends on ${on(me.until)}. You won’t be charged again.` : me.status === 'past_due' ? ' Your last payment didn’t go through. Please check your card.' : ` It renews on ${on(me.until)}.` : ''}{!me.owner && me.plan === 'family' && ' It is shared with you by your family.'}</p>
        {(!me.owner || me.status === 'ending') && <Link className="btn btn-sun small" href="/benefits">See your benefits</Link>}
        {me.owner && me.status !== 'ending' && (
          <div className="row">
            <Link className="btn btn-sun small" href="/benefits">See your benefits</Link>
            <button type="button" className="btn btn-line small" disabled={busy} onClick={() => run(async () => { const r = await manage('billing'); if (r.url) { location.href = r.url; return ''; } return r.error ?? 'Billing could not open.'; })}>Card and receipts</button>
            {!sure ? <button type="button" className="btn btn-line small" onClick={() => setSure(true)}>Cancel membership</button> : <><button type="button" className="btn btn-line small" disabled={busy} onClick={() => run(async () => { const r = await manage('cancel'); setSure(false); if (r.error) return r.error; await refreshMember(); return 'Your membership is cancelled.'; })}>Yes, cancel it</button><button type="button" className="btn btn-line small" onClick={() => setSure(false)}>Keep it</button></>}
          </div>
        )}
        {me.owner && me.plan === 'family' && (
          <form onSubmit={(e) => { e.preventDefault(); run(async () => { const r = await saveFamily(emails.split(/[\s,;]+/)); if (r.error) return r.error; await refreshMember(); return 'Saved. They can sign in with those addresses and everything will be open.'; }); }}>
            <label className="field">Share with up to {FAMILY_SEATS - 1} people. One email address on each line<textarea id="family" rows={5} value={emails} onChange={(e) => setEmails(e.target.value)} /></label>
            <button className="btn btn-sun small" type="submit" disabled={busy}>Save my family</button>
          </form>
        )}
        {msg && <p role="status">{msg}</p>}
      </div>
    </section>
  );
}

export default function Plus() {
  const me = useMember();
  const [busy, setBusy] = useState<PlanId | ''>(''), [msg, setMsg] = useState('');
  const join = async (id: PlanId) => {
    setMsg('');
    if (PREVIEW) { setPreviewMember(true); refreshMember(); scrollTo({ top: 0, behavior: 'smooth' }); return; }
    if (!me.open) return setMsg('Memberships aren’t open yet. Please check back soon.');
    if (!me.signedIn) return openSignIn('Sign in first, so your membership is saved to you.');
    setBusy(id);
    const r = await startCheckout(id).catch(() => ({ error: 'Something went wrong. Please try again.' }));
    if (r === 'paid') {
      setMsg('Thank you. Opening your membership…');
      // The payment service tells our server a moment later.
      for (let i = 0; i < 12; i++) { await new Promise((ok) => setTimeout(ok, 2000)); await refreshMember(); if (document.querySelector('.mine')) break; }
      setMsg(document.querySelector('.mine') ? '' : 'Your payment went through. It can take a few minutes to show here.');
    } else if (typeof r === 'object') setMsg(r.error);
    setBusy('');
  };
  return (
    <>
      {PREVIEW && (
        <div className="preview-bar"><p><b>Preview.</b> No money is taken on this page. Switch to see what each visitor sees.</p><div className="seg" role="group" aria-label="Preview as">{[['Free visitor', false], ['Member', true]].map(([n, v]) => <button key={String(n)} type="button" aria-pressed={me.member === v} onClick={() => { setPreviewMember(v as boolean); refreshMember(); }}>{n}</button>)}</div></div>
      )}
      {me.member && <Mine />}
      {!me.member && (
        <section className="plans-row" aria-label="Plans">
          {MEMBER_PLANS.map((p) => (
            <article key={p.id} className={p.best ? 'best' : ''}>
              {p.best && <em>Best for most people</em>}
              <h2>{p.name}</h2>
              <p className="price"><b>{money(p.price)}</b> a {p.per}</p>
              <p>{p.per === 'year' ? `${money(p.price / 12)} a month. ${p.line}` : p.line}</p>
              <ul className="ticks">{p.points.map((x) => <li key={x}>{x}</li>)}</ul>
              <button type="button" className={`btn ${p.best ? 'btn-sun' : 'btn-primary'}`} disabled={!!busy} onClick={() => join(p.id)}>{busy === p.id ? 'Opening' : `Try free for ${TRIAL_DAYS} days`}</button>
            </article>
          ))}
        </section>
      )}
      {msg && <p className="care" role="status">{msg}</p>}
      {!me.member && <p className="plans-fine">Then the price above, renewed each month or year until you cancel. We ask for a card, and nothing is charged for {TRIAL_DAYS} days. Prices are in US dollars, and sales tax may be added. <Link href="/terms">Terms and refunds</Link></p>}
      <section className="compare">
        <h2>What you get</h2>
        <table><thead><tr><th scope="col">In Selah</th><th scope="col">Free</th><th scope="col">Plus</th></tr></thead><tbody>{COMPARE.map((c) => <tr key={c.what}><th scope="row">{c.what}</th><td>{c.free}</td><td>{c.plus}</td></tr>)}</tbody></table>
      </section>
      <section className="faq">
        <h2>Questions</h2>
        <details><summary>Why charge at all?</summary><p>Recording, writing and running Selah costs money, and we never carry other companies’ advertising or sell your information. The Bible and the words of every prayer are free, and they will stay free.</p></details>
        <details><summary>How do I cancel?</summary><p>On this page, in two taps. You keep everything until the end of the time you have paid for.</p></details>
        <details><summary>What if I can’t afford it?</summary><p>Everything you need to pray every day is free. {process.env.NEXT_PUBLIC_CONTACT_EMAIL ? <>If you would use the rest and money is tight, write to {process.env.NEXT_PUBLIC_CONTACT_EMAIL} and we’ll help.</> : 'If you would use the rest and money is tight, write to us and we’ll help.'}</p></details>
        <details><summary>Whose voice is it?</summary><p>Anna and Thomas are AI voices, made by computer and chosen to be warm and unhurried. You can switch between them at any time.</p></details>
        <details><summary>Can my family share?</summary><p>Yes. The Family plan covers up to {FAMILY_SEATS} people. Everyone signs in with their own email address, and nobody can see another person’s prayers or notes.</p></details>
        <details><summary>Can I give without joining?</summary><p>Yes, and thank you. <Link href="/donate">Support Selah through PayPal</Link> with any amount.</p></details>
      </section>
    </>
  );
}

/** A quiet line on the home page and at the end of members' sections. */
export function PlusBand() {
  const me = useMember();
  if (!me.ready || me.member) return null;
  return (
    <section className="plus-band">
      <div className="wrap"><div><h2>Selah Plus</h2><p>Every prayer recorded, six guided journeys, sleep stories, and more questions for Selah AI. From {money(MEMBER_PLANS[1].price / 12)} a month, after {TRIAL_DAYS} days free.</p></div><Link className="btn btn-primary" href="/membership">See the plans</Link></div>
    </section>
  );
}
