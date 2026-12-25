import type { NextRequest } from 'next/server';
import { MEMBER_PLANS, TRIAL_DAYS } from '@/content/membership';
import { currentUser } from '@/lib/auth';
import { paddlePrices, provider, razorpayPlans, subFor, subs } from '@/lib/membership';

export const dynamic = 'force-dynamic';

/** Gives the browser what it needs to open the payment window. The price always comes from the server. */
export async function POST(req: NextRequest) {
  const user = await currentUser();
  if (!user) return Response.json({ error: 'signin' }, { status: 401 });
  const plan = MEMBER_PLANS.find((p) => p.id === req.nextUrl.searchParams.get('plan'));
  const kind = provider();
  if (!plan) return Response.json({ error: 'Choose a plan.' }, { status: 400 });
  if (!kind) return Response.json({ error: 'Memberships are not open yet.' }, { status: 503 });
  const now = await subFor(user);
  if (now?.userId === user.id && now.status !== 'ending') return Response.json({ error: 'You already have a membership. You can change it from this page.' }, { status: 409 });

  if (kind === 'paddle') {
    const price = paddlePrices()[plan.id];
    if (!price) return Response.json({ error: 'This plan is not open yet.' }, { status: 503 });
    return Response.json({ kind, price, token: process.env.NEXT_PUBLIC_PADDLE_CLIENT_TOKEN, sandbox: process.env.PADDLE_ENV === 'sandbox', email: user.email, userId: user.id });
  }
  const planId = razorpayPlans()[plan.id];
  if (!planId) return Response.json({ error: 'This plan is not open yet.' }, { status: 503 });
  // One free trial for each person.
  const had = await (await subs()).countDocuments({ userId: user.id }, { limit: 1 });
  const res = await fetch('https://api.razorpay.com/v1/subscriptions', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Authorization: 'Basic ' + Buffer.from(`${process.env.RAZORPAY_KEY_ID}:${process.env.RAZORPAY_KEY_SECRET}`).toString('base64') },
    body: JSON.stringify({ plan_id: planId, quantity: 1, total_count: plan.per === 'month' ? 120 : 10, customer_notify: 1, notes: { userId: user.id }, ...(had ? {} : { start_at: Math.floor(Date.now() / 1000) + TRIAL_DAYS * 86400 }) }),
  });
  const data = await res.json().catch(() => null);
  if (!res.ok || !data?.id) { console.error('razorpay subscription failed', res.status, data?.error?.description); return Response.json({ error: 'The payment service did not answer. Please try again.' }, { status: 502 }); }
  return Response.json({ kind, subscription: data.id, key: process.env.RAZORPAY_KEY_ID, email: user.email, name: user.name });
}
