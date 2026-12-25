import { currentUser } from '@/lib/auth';
import { subFor, subs } from '@/lib/membership';

export const dynamic = 'force-dynamic';
const paddleHost = () => (process.env.PADDLE_ENV === 'sandbox' ? 'https://sandbox-api.paddle.com' : 'https://api.paddle.com');

/** Cancels at the end of the time already paid for (POST ?do=cancel), or opens the billing page (POST ?do=billing). */
export async function POST(req: Request) {
  const user = await currentUser();
  if (!user) return Response.json({ error: 'signin' }, { status: 401 });
  const s = await subFor(user);
  if (!s || s.userId !== user.id) return Response.json({ error: 'There is no membership on this account.' }, { status: 404 });
  const what = new URL(req.url).searchParams.get('do');
  const fail = (r: Response) => { console.error('manage failed', what, r.status); return Response.json({ error: 'The payment service did not answer. Please try again.' }, { status: 502 }); };
  if (s.provider === 'paddle') {
    const headers = { Authorization: `Bearer ${process.env.PADDLE_API_KEY}`, 'Content-Type': 'application/json' };
    if (what === 'billing') {
      const r = await fetch(`${paddleHost()}/customers/${s.customer}/portal-sessions`, { method: 'POST', headers, body: JSON.stringify({ subscription_ids: [s.sub] }) });
      return r.ok ? Response.json({ url: (await r.json()).data?.urls?.general?.overview }) : fail(r);
    }
    const r = await fetch(`${paddleHost()}/subscriptions/${s.sub}/cancel`, { method: 'POST', headers, body: JSON.stringify({ effective_from: 'next_billing_period' }) });
    if (!r.ok) return fail(r);
  } else {
    if (what === 'billing') return Response.json({ error: 'To change your card, cancel and join again. You keep the time you have paid for.' }, { status: 400 });
    // During a free trial there is no paid cycle to finish, so Razorpay cancels at once.
    const r = await fetch(`https://api.razorpay.com/v1/subscriptions/${s.sub}/cancel`, { method: 'POST', headers: { 'Content-Type': 'application/json', Authorization: 'Basic ' + Buffer.from(`${process.env.RAZORPAY_KEY_ID}:${process.env.RAZORPAY_KEY_SECRET}`).toString('base64') }, body: JSON.stringify({ cancel_at_cycle_end: s.status === 'trialing' ? 0 : 1 }) });
    if (!r.ok) return fail(r);
  }
  await (await subs()).updateOne({ _id: s._id }, { $set: { status: 'ending' } });
  return Response.json({ ok: true, until: s.until });
}
