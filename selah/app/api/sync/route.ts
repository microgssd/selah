import { NextResponse, type NextRequest } from 'next/server';
import { currentUser } from '@/lib/auth';
import { getDb } from '@/lib/db';

export const dynamic = 'force-dynamic';

type Rec = { v: unknown; t: number };
/** Only the kinds of record the site itself saves. */
const KEY = /^(hl|note|plan|walk|pray|rem|mem|quiz|set|habit|day|jour|chat):[\w.:-]{1,60}$/;
const MAX = 4000;

/** POST the device's records; returns the merged set. The newest version of each record wins. */
export async function POST(req: NextRequest) {
  const user = await currentUser();
  if (!user) return NextResponse.json({ error: 'signin' }, { status: 401 });
  const raw = await req.text();
  if (raw.length > 2_000_000) return NextResponse.json({ error: 'Too much data' }, { status: 413 });
  let body: Record<string, Rec>;
  try {
    body = JSON.parse(raw);
  } catch {
    return NextResponse.json({ error: 'Bad request' }, { status: 400 });
  }
  const now = Date.now() + 60_000;
  const col = (await getDb()).collection<{ _id: string; userId: string; k: string; v: unknown; t: number }>('user_data');
  await col.createIndex({ userId: 1 }, { name: 'by_user' });
  const have = new Map((await col.find({ userId: user.id }).toArray()).map((d) => [d.k, d]));
  const ops = [];
  for (const [k, r] of Object.entries(body ?? {}).slice(0, MAX)) {
    if (!KEY.test(k) || typeof r?.t !== 'number' || r.t > now) continue;
    const old = have.get(k);
    if (old && old.t >= r.t) continue;
    if (!old && have.size >= MAX) continue;
    const doc = { userId: user.id, k, v: r.v ?? null, t: r.t };
    have.set(k, { _id: `${user.id}:${k}`, ...doc });
    ops.push({ updateOne: { filter: { _id: `${user.id}:${k}` }, update: { $set: doc }, upsert: true } });
  }
  if (ops.length) await col.bulkWrite(ops, { ordered: false });
  return NextResponse.json(Object.fromEntries([...have.values()].map((d) => [d.k, { v: d.v, t: d.t }])));
}

/** Deletes everything saved for the signed-in user. */
export async function DELETE() {
  const user = await currentUser();
  if (!user) return NextResponse.json({ error: 'signin' }, { status: 401 });
  await (await getDb()).collection('user_data').deleteMany({ userId: user.id });
  return NextResponse.json({ ok: true });
}
