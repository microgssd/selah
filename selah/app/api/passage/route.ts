import { NextResponse, type NextRequest } from 'next/server';
import { getPassage } from '@/lib/bible';
import { toTranslation } from '@/lib/translations';

/** GET /api/passage?ref=Psalm 95:1-7&t=bsb */
export async function GET(req: NextRequest) {
  const q = req.nextUrl.searchParams;
  const t = toTranslation(q.get('t'));
  const p = await getPassage(t, q.get('ref') ?? '');
  if (!p) return NextResponse.json({ error: 'We couldn’t find that passage.' }, { status: 404 });
  return NextResponse.json({ ...p, t }, { headers: { 'Cache-Control': 'public, max-age=86400' } });
}
