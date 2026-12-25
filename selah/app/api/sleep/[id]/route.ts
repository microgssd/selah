import { sleepFree } from '@/content/membership';
import { SLEEP_TEXT } from '@/content/sleep-text';
import { isMember } from '@/lib/membership';

export const dynamic = 'force-dynamic';
export async function GET(_: Request, { params }: { params: { id: string } }) {
  const text = Object.hasOwn(SLEEP_TEXT, params.id) ? SLEEP_TEXT[params.id] : undefined;
  if (!text) return Response.json({ error: 'Not found' }, { status: 404 });
  if (!sleepFree(params.id) && !(await isMember())) return Response.json({ error: 'member' }, { status: 402 });
  return Response.json({ text });
}
