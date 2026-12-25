import 'server-only';
import { FAMILY_SEATS, type PlanId } from '@/content/membership';
import { currentUser, type SessionUser } from './auth';
import { getDb } from './db';
import { gives, type PlanMap, type Provider, type SubRecord } from './payments';

export type Membership = { signedIn: boolean; member: boolean; plan: PlanId | null; status: SubRecord['status'] | null; until: number | null; owner: boolean; family: string[]; open: boolean };
type SubDoc = SubRecord & { family?: string[] };

export const provider = (): Provider | null =>
  process.env.PADDLE_API_KEY && process.env.NEXT_PUBLIC_PADDLE_CLIENT_TOKEN ? 'paddle' : process.env.RAZORPAY_KEY_ID && process.env.RAZORPAY_KEY_SECRET ? 'razorpay' : null;
export const paddlePrices = (): PlanMap => ({ monthly: process.env.PADDLE_PRICE_MONTHLY, yearly: process.env.PADDLE_PRICE_YEARLY, family: process.env.PADDLE_PRICE_FAMILY });
export const razorpayPlans = (): PlanMap => ({ monthly: process.env.RAZORPAY_PLAN_MONTHLY, yearly: process.env.RAZORPAY_PLAN_YEARLY, family: process.env.RAZORPAY_PLAN_FAMILY });

export const subs = async () => (await getDb()).collection<SubDoc>('memberships');

/** The best live subscription for a person: their own, or a family one that lists their email address. */
export async function subFor(user: Pick<SessionUser, 'id' | 'email'>): Promise<SubDoc | null> {
  const list = await (await subs()).find({ $or: [{ userId: user.id }, { plan: 'family', family: user.email.toLowerCase() }] }).toArray();
  return list.filter((s) => gives(s)).sort((a, b) => Number(b.userId === user.id) - Number(a.userId === user.id) || b.until - a.until)[0] ?? null;
}
const NONE: Membership = { signedIn: false, member: false, plan: null, status: null, until: null, owner: false, family: [], open: false };
export async function membership(): Promise<Membership> {
  const base = { ...NONE, open: !!provider() };
  if (process.env.SELAH_UNLOCK_ALL === '1') return { ...base, member: true, plan: 'yearly', status: 'active' };
  const user = await currentUser();
  if (!user) return base;
  const s = await subFor(user);
  if (!s) return { ...base, signedIn: true };
  const owner = s.userId === user.id;
  return { ...base, signedIn: true, member: true, plan: s.plan, status: s.status, until: s.until, owner, family: owner ? (s.family ?? []) : [] };
}
export const isMember = async () => (await membership()).member;

/** Saves an event. Older events that arrive late are ignored. */
export async function saveSub(r: SubRecord) {
  const col = await subs();
  await col.createIndex({ userId: 1 }, { name: 'by_user' });
  await col.createIndex({ family: 1 }, { name: 'by_family' });
  const old = await col.findOne({ _id: r._id });
  if (old && old.at > r.at) return false;
  const { _id, ...rest } = r;
  // Razorpay keeps saying "active" after someone cancels, until the paid time runs out.
  if (r.provider === 'razorpay' && old?.status === 'ending' && r.status === 'active' && r.until <= old.until) rest.status = 'ending';
  await col.updateOne({ _id }, { $set: rest }, { upsert: true });
  return true;
}
export const cleanFamily = (list: unknown, own: string) =>
  [...new Set((Array.isArray(list) ? list : []).map((x) => String(x).trim().toLowerCase()).filter((x) => /^[^\s@]{1,64}@[^\s@]{1,190}\.[^\s@]{2,}$/.test(x) && x !== own.toLowerCase()))].slice(0, FAMILY_SEATS - 1);
