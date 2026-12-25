import { JOURNEY_TEXT } from '@/content/journey-text';
import { dayFree } from '@/content/membership';
import { isMember } from '@/lib/membership';

export const dynamic = 'force-dynamic';
export async function GET(_: Request, { params }: { params: { id: string; day: string } }) {
  const n = Number(params.day), d = Object.hasOwn(JOURNEY_TEXT, params.id) ? JOURNEY_TEXT[params.id][n - 1] : undefined;
  if (!d) return Response.json({ error: 'Not found' }, { status: 404 });
  if (!dayFree(params.id, n) && !(await isMember())) return Response.json({ error: 'member' }, { status: 402 });
  return Response.json({ ref: d[0], text: d[1], act: d[2] });
}
