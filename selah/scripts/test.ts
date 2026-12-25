/** npm test: checks the rules that decide who pays, who gets in, and what a streak is. */
import { createHmac } from 'node:crypto';
import CLIPS from '../content/clips.json';
import { COMPARE, dayFree, isFree, MEMBER_PLANS, refClip } from '../content/membership';
import { JOURNEYS } from '../content/journeys';
import { JOURNEY_TEXT } from '../content/journey-text';
import { SLEEPS } from '../content/sleep';
import { SLEEP_TEXT } from '../content/sleep-text';
import { DAILIES } from '../content/daily';
import { HOURS, PRAYERS } from '../content/prayers';
import { STORIES } from '../content/stories';
import { graceStreak } from '../lib/habit';
import { iso } from '../lib/church-year';
import { fromPaddle, fromRazorpay, gives, paddleOk, razorpayOk } from '../lib/payments';

let bad = 0, n = 0;
const ok = (name: string, x: unknown) => { n++; if (!x) { bad++; console.log('✗', name); } };
const sign = (k: string, b: string) => createHmac('sha256', k).update(b).digest('hex');

// Signatures
const now = Date.now(), ts = Math.floor(now / 1000), body = '{"a":1}';
const h = `ts=${ts};h1=${sign('key', `${ts}:${body}`)}`;
ok('paddle: good signature', paddleOk(h, body, 'key', now));
ok('paddle: second signature during a key change', paddleOk(`ts=${ts};h1=${'0'.repeat(64)};h1=${sign('key', `${ts}:${body}`)}`, body, 'key', now));
ok('paddle: changed body refused', !paddleOk(h, body + ' ', 'key', now));
ok('paddle: wrong key refused', !paddleOk(h, body, 'other', now));
ok('paddle: old message refused', !paddleOk(h, body, 'key', now + 60_000));
ok('paddle: empty key or header refused', !paddleOk(h, body, '', now) && !paddleOk(null, body, 'key', now) && !paddleOk('ts=;h1=', body, 'key', now));
ok('razorpay: good, changed, missing, empty key', razorpayOk(sign('k', body), body, 'k') && !razorpayOk(sign('k', body), body + '1', 'k') && !razorpayOk(null, body, 'k') && !razorpayOk(sign('', body), body, ''));

// Events
const P = { monthly: 'pri_m', yearly: 'pri_y', family: 'pri_f' }, end = new Date(now + 5 * 864e5).toISOString();
const pe = (d: object, t = 'subscription.updated') => ({ event_type: t, occurred_at: new Date(now).toISOString(), data: { id: 'sub_1', customer_id: 'ctm_1', status: 'active', custom_data: { userId: 'u1' }, items: [{ price: { id: 'pri_y' } }], current_billing_period: { ends_at: end }, ...d } });
ok('paddle: active yearly', fromPaddle(pe({}), P)?.plan === 'yearly' && fromPaddle(pe({}), P)?.status === 'active');
ok('paddle: trial', fromPaddle(pe({ status: 'trialing' }), P)?.status === 'trialing');
ok('paddle: cancel at the end', fromPaddle(pe({ scheduled_change: { action: 'cancel' } }), P)?.status === 'ending');
ok('paddle: cancelled', fromPaddle(pe({ status: 'canceled', current_billing_period: null }), P)?.status === 'ended');
ok('paddle: unknown price or no user gives nothing', !fromPaddle(pe({ items: [{ price: { id: 'x' } }] }), P) && !fromPaddle(pe({ custom_data: null }), P) && !fromPaddle(pe({}, 'transaction.completed'), P));
const re = (s: object) => ({ event: 'subscription.charged', created_at: ts, payload: { subscription: { entity: { id: 'sub_2', plan_id: 'pri_m', status: 'active', current_end: ts + 9e5, notes: { userId: 'u2' }, ...s } } } });
ok('razorpay: active, trial, failed card, cancelled, halted', fromRazorpay(re({}), P)?.status === 'active' && fromRazorpay(re({ status: 'authenticated', current_end: null, charge_at: ts + 6e5 }), P)?.until === (ts + 6e5) * 1000 && fromRazorpay(re({ status: 'pending' }), P)?.status === 'past_due' && fromRazorpay(re({ status: 'cancelled', current_end: null }), P)?.status === 'ended' && fromRazorpay(re({ status: 'halted' }), P)?.status === 'ended');
ok('access: live, three days’ grace, then closed', gives({ status: 'active', until: now + 1 }) && gives({ status: 'past_due', until: now - 2 * 864e5 }) && !gives({ status: 'active', until: now - 4 * 864e5 }) && !gives({ status: 'ending', until: now - 1 }) && !gives({ status: 'ended', until: now + 9e9 }));

// Free and member recordings, and that the plans table tells the truth
const all = Object.keys(CLIPS), free = (p: string[]) => p.filter(isFree).length;
ok('free prayers match the table', COMPARE.find((c) => c.what === 'Recorded prayers')!.free.includes(String(free(PRAYERS.map((p) => `prayer-${p.slug}`)))) && PRAYERS.length === 28);
ok('free stories', free(STORIES.map((s) => `story-${s.slug}`)) === 3 && STORIES.length === 25);
ok('free sleep', SLEEPS.filter((s) => (s.psalm ? isFree(refClip(s.psalm)) : isFree(s.id))).length === 2 && SLEEPS.length === 12 && SLEEPS.every((s) => !!s.free === isFree(s.psalm ? refClip(s.psalm) : s.id)));
ok('journeys: 77 days, free days match, text for each', JOURNEYS.reduce((a, j) => a + j.days, 0) === 77 && JOURNEYS.length === 6 && JOURNEYS.every((j) => JOURNEY_TEXT[j.id].length === j.days && dayFree(j.id, j.free) && (j.free === j.days || !dayFree(j.id, j.free + 1)) && !dayFree(j.id, 0)));
ok('morning prayer is free all week, evening is not', [0, 1, 2, 3, 4, 5, 6].every((w) => ['hour-morning', 'hour-morning-end', refClip(HOURS[0].open), refClip(HOURS[0].psalms[w]), refClip(HOURS[0].read[w]), 'prayer-lords-prayer'].every(isFree)) && !isFree('hour-evening'));
ok('unknown names are locked', !isFree('lent-0') && !isFree('lent-41') && !isFree('x') && !isFree('print-journal') && !isFree('constructor-1'));
const need = [...PRAYERS.map((p) => `prayer-${p.slug}`), ...DAILIES.map((_, i) => `daily-${i + 1}`), ...STORIES.map((s) => `story-${s.slug}`), ...Object.keys(SLEEP_TEXT), ...JOURNEYS.flatMap((j) => j.titles.map((_, i) => `${j.id}-${i + 1}`)), ...HOURS.flatMap((h) => [`hour-${h.id}`, `hour-${h.id}-end`, ...[h.open, ...h.psalms, ...h.read].map(refClip)]), ...SLEEPS.flatMap((s) => (s.psalm ? [refClip(s.psalm)] : []))];
const missing = [...new Set(need)].filter((x) => !all.includes(x));
ok(`every recording is there (missing ${missing.length}: ${missing.slice(0, 5)})`, !missing.length);
ok('yearly is half of monthly', Math.round((1 - MEMBER_PLANS[1].price / (MEMBER_PLANS[0].price * 12)) * 100) === 50);

// Streaks with grace. T is today, days are counted back from it.
const T = 20800, s = (days: number[]) => { const set = new Set(days.map((d) => iso(T - d))); return graceStreak((d) => set.has(d), T); };
ok('nothing', s([]).n === 0); ok('today only', s([0]).n === 1); ok('today still open', s([1, 2]).n === 2);
ok('one missed day is covered', s([0, 2, 3]).n === 3 && s([0, 2, 3]).grace.length === 1); ok('missed yesterday, today open', s([2, 3]).n === 2);
ok('two missed days end it', s([0, 3, 4]).n === 1); ok('second miss inside a week ends it', s([0, 2, 4, 5]).n === 2); ok('a miss a week apart is covered', s([0, 2, 3, 4, 5, 6, 7, 9]).n === 8);

console.log(bad ? `${bad} of ${n} checks failed` : `All ${n} checks passed`);
process.exit(bad ? 1 : 0);
