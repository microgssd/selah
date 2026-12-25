import type { NextRequest } from 'next/server';
import { paddlePrices, razorpayPlans, saveSub } from '@/lib/membership';
import { fromPaddle, fromRazorpay, paddleOk, razorpayOk } from '@/lib/payments';

export const dynamic = 'force-dynamic';

/** The payment provider calls this address. Only signed messages count: this is the only place that turns a membership on. */
export async function POST(req: NextRequest) {
  const body = await req.text();
  const paddle = req.headers.get('paddle-signature'), razor = req.headers.get('x-razorpay-signature');
  const good = paddle ? paddleOk(paddle, body, process.env.PADDLE_WEBHOOK_SECRET ?? '') : razorpayOk(razor, body, process.env.RAZORPAY_WEBHOOK_SECRET ?? '');
  if (!good) return new Response('Bad signature', { status: 401 });
  let event: unknown;
  try { event = JSON.parse(body); } catch { return new Response('Bad request', { status: 400 }); }
  const rec = paddle ? fromPaddle(event, paddlePrices()) : fromRazorpay(event, razorpayPlans());
  if (rec) await saveSub(rec); // a database error returns 500, and the provider tries again
  return Response.json({ ok: true });
}
