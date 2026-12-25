/** Payment provider maths: signatures, and turning each provider's event into one simple record. No network, no database. */
import { createHmac, timingSafeEqual } from 'node:crypto';
import type { PlanId } from '@/content/membership';

export type Provider = 'paddle' | 'razorpay';
export type SubRecord = { _id: string; provider: Provider; sub: string; customer: string | null; userId: string; plan: PlanId; status: 'active' | 'trialing' | 'past_due' | 'ending' | 'ended'; until: number; at: number };

const same = (a: string, b: string) => { const x = Buffer.from(a), y = Buffer.from(b); return x.length === y.length && timingSafeEqual(x, y); };
const hmac = (key: string, body: string) => createHmac('sha256', key).update(body, 'utf8').digest('hex');

/** Paddle-Signature: ts=…;h1=… (more than one h1 while a secret is being changed). Events older than `tolerance` seconds are refused. */
export function paddleOk(header: string | null, body: string, secret: string, now = Date.now(), tolerance = 30): boolean {
  if (!header || !secret) return false;
  const parts = header.split(';').map((p) => p.split('=') as [string, string]);
  const ts = parts.find(([k]) => k === 'ts')?.[1];
  if (!ts || !/^\d+$/.test(ts) || Math.abs(now / 1000 - Number(ts)) > tolerance) return false;
  const want = hmac(secret, `${ts}:${body}`);
  return parts.some(([k, v]) => k === 'h1' && !!v && same(v, want));
}
export const razorpayOk = (header: string | null, body: string, secret: string) => !!header && !!secret && same(header, hmac(secret, body));

export type PlanMap = Partial<Record<PlanId, string>>;
const planOf = (map: PlanMap, id: string | undefined) => (Object.keys(map) as PlanId[]).find((k) => map[k] && map[k] === id);

/* eslint-disable @typescript-eslint/no-explicit-any */
export function fromPaddle(e: any, prices: PlanMap): SubRecord | null {
  if (!String(e?.event_type ?? '').startsWith('subscription.')) return null;
  const d = e.data ?? {}, plan = planOf(prices, d.items?.[0]?.price?.id), userId = d.custom_data?.userId;
  if (!plan || typeof userId !== 'string' || !d.id) return null;
  const until = Date.parse(d.current_billing_period?.ends_at ?? d.next_billed_at ?? d.canceled_at ?? '') || 0;
  const ending = d.scheduled_change?.action === 'cancel';
  const status = d.status === 'canceled' || d.status === 'paused' ? 'ended' : d.status === 'past_due' ? 'past_due' : ending ? 'ending' : d.status === 'trialing' ? 'trialing' : 'active';
  return { _id: `paddle:${d.id}`, provider: 'paddle', sub: d.id, customer: d.customer_id ?? null, userId, plan, status, until, at: Date.parse(e.occurred_at) || Date.now() };
}
export function fromRazorpay(e: any, plans: PlanMap): SubRecord | null {
  if (!String(e?.event ?? '').startsWith('subscription.')) return null;
  const s = e.payload?.subscription?.entity ?? {}, plan = planOf(plans, s.plan_id), userId = s.notes?.userId;
  if (!plan || typeof userId !== 'string' || !s.id) return null;
  const now = (e.created_at ?? Date.now() / 1000) * 1000;
  // "authenticated" means the card is saved and the free trial is running until the first charge.
  const until = (s.status === 'authenticated' ? (s.charge_at ?? s.start_at) : (s.current_end ?? s.charge_at)) * 1000 || 0;
  const status = s.status === 'authenticated' ? 'trialing' : s.status === 'active' ? 'active' : s.status === 'pending' ? 'past_due' : s.status === 'cancelled' && until > now ? 'ending' : 'ended';
  if (s.status === 'created') return null;
  return { _id: `razorpay:${s.id}`, provider: 'razorpay', sub: s.id, customer: s.customer_id ?? null, userId, plan, status, until, at: now };
}
/** Whether a subscription gives access now. A failed payment keeps access for three days so a card can be fixed. */
const GRACE = 3 * 864e5;
export const gives = (s: Pick<SubRecord, 'status' | 'until'>, now = Date.now()) => s.status !== 'ended' && s.until + (s.status === 'ending' ? 0 : GRACE) > now;
