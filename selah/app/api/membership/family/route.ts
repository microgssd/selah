import { currentUser } from '@/lib/auth';
import { cleanFamily, subFor, subs } from '@/lib/membership';

export const dynamic = 'force-dynamic';
/** The owner of a family plan lists the email addresses that share it. */
export async function POST(req: Request) {
  const user = await currentUser();
  if (!user) return Response.json({ error: 'signin' }, { status: 401 });
  const s = await subFor(user);
  if (!s || s.userId !== user.id || s.plan !== 'family') return Response.json({ error: 'Only the owner of a family plan can do this.' }, { status: 403 });
  const family = cleanFamily((await req.json().catch(() => ({})))?.emails, user.email);
  await (await subs()).updateOne({ _id: s._id }, { $set: { family } });
  return Response.json({ family });
}
