import { NextResponse, type NextRequest } from 'next/server';
import { currentUser } from '@/lib/auth';
import { sql } from '@/lib/db';

export const dynamic = 'force-dynamic';

type Rec = { v: unknown; t: number };
/** Only the kinds of record the site itself saves. */
const KEY = /^(hl|note|plan|walk|pray|rem|mem|quiz|set|habit|day|jour|chat|read):[\w.:-]{1,60}$/;
const MAX = 6000;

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
  const rows = await sql<{ k: string; v: unknown; t: number }>('select k, v, t::float8 as t from user_data where user_id = $1', [user.id]);
  const have = new Map(rows.map((d) => [d.k, d]));
  const put: { k: string; v: string; t: number }[] = [];
  for (const [k, r] of Object.entries(body ?? {}).slice(0, MAX)) {
    if (!KEY.test(k) || typeof r?.t !== 'number' || !Number.isFinite(r.t) || r.t > now) continue;
    const old = have.get(k), t = Math.round(r.t), v = r.v ?? null;
    if ((old && old.t >= t) || (!old && have.size >= MAX)) continue;
    have.set(k, { k, v, t });
    put.push({ k, v: JSON.stringify(v).replace(/\\u0000/g, ''), t }); // Postgres cannot keep a NUL character
  }
  if (put.length)
    await sql(
      `insert into user_data as d (user_id, k, v, t) select $1, x.k, x.v::jsonb, x.t from unnest($2::text[], $3::text[], $4::bigint[]) as x(k, v, t)
       on conflict (user_id, k) do update set v = excluded.v, t = excluded.t where d.t < excluded.t`,
      [user.id, put.map((x) => x.k), put.map((x) => x.v), put.map((x) => x.t)],
    );
  return NextResponse.json(Object.fromEntries([...have.values()].map((d) => [d.k, { v: d.v, t: d.t }])));
}

/** Deletes everything saved for the signed-in user. */
export async function DELETE() {
  const user = await currentUser();
  if (!user) return NextResponse.json({ error: 'signin' }, { status: 401 });
  await sql('delete from user_data where user_id = $1', [user.id]);
  return NextResponse.json({ ok: true });
}
