import 'server-only';
import { FAMILY_SEATS, type PlanId } from '@/content/membership';
import { currentUser, type SessionUser } from './auth';
import { sql } from './db';
import { gives, type PlanMap, type Provider, type SubRecord } from './payments';

export type Membership = { signedIn: boolean; member: boolean; plan: PlanId | null; status: SubRecord['status'] | null; until: number | null; owner: boolean; family: string[]; open: boolean };
type SubDoc = SubRecord & { family?: string[] };

export const provider = (): Provider | null =>
  process.env.PADDLE_API_KEY && process.env.NEXT_PUBLIC_PADDLE_CLIENT_TOKEN ? 'paddle' : process.env.RAZORPAY_KEY_ID && process.env.RAZORPAY_KEY_SECRET ? 'razorpay' : null;
export const paddlePrices = (): PlanMap => ({ monthly: process.env.PADDLE_PRICE_MONTHLY, yearly: process.env.PADDLE_PRICE_YEARLY, family: process.env.PADDLE_PRICE_FAMILY });
export const razorpayPlans = (): PlanMap => ({ monthly: process.env.RAZORPAY_PLAN_MONTHLY, yearly: process.env.RAZORPAY_PLAN_YEARLY, family: process.env.RAZORPAY_PLAN_FAMILY });

const COLS = `id as "_id", provider, sub, customer, user_id as "userId", plan, status, until::float8 as until, at::float8 as at, family`;
export const hadBefore = async (userId: string) => (await sql('select 1 from memberships where user_id = $1 limit 1', [userId])).length > 0;
export const setFamily = (id: string, family: string[]) => sql('update memberships set family = $2 where id = $1', [id, family]);
export const markEnding = (id: string) => sql(`update memberships set status = 'ending' where id = $1`, [id]);

/** The best live subscription for a person: their own, or a family one that lists their email address. */
export async function subFor(user: Pick<SessionUser, 'id' | 'email'>): Promise<SubDoc | null> {
  const list = await sql<SubDoc>(`select ${COLS} from memberships where user_id = $1 or (plan = 'family' and $2 = any(family))`, [user.id, user.email.toLowerCase()]);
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

/** Saves an event in one step, so two messages arriving together cannot undo each other. Older events that arrive late are ignored. */
export async function saveSub(r: SubRecord) {
  const rows = await sql(
    `insert into memberships as m (id, provider, sub, customer, user_id, plan, status, until, at) values ($1, $2, $3, $4, $5, $6, $7, $8, $9)
     on conflict (id) do update set customer = excluded.customer, user_id = excluded.user_id, plan = excluded.plan, until = excluded.until, at = excluded.at,
       -- Razorpay keeps saying "active" after someone cancels, until the paid time runs out.
       status = case when excluded.provider = 'razorpay' and m.status = 'ending' and excluded.status = 'active' and excluded.until <= m.until then 'ending' else excluded.status end
     where m.at <= excluded.at returning id`,
    [r._id, r.provider, r.sub, r.customer, r.userId, r.plan, r.status, Math.round(r.until), Math.round(r.at)],
  );
  return rows.length > 0;
}
export const cleanFamily = (list: unknown, own: string) =>
  [...new Set((Array.isArray(list) ? list : []).map((x) => String(x).trim().toLowerCase()).filter((x) => /^[^\s@]{1,64}@[^\s@]{1,190}\.[^\s@]{2,}$/.test(x) && x !== own.toLowerCase()))].slice(0, FAMILY_SEATS - 1);
