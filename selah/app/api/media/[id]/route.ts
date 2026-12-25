import fs from 'node:fs/promises';
import path from 'node:path';
import type { NextRequest } from 'next/server';
import { isFree } from '@/content/membership';
import { toVoice } from '@/content/voices';
import { isMember } from '@/lib/membership';

export const dynamic = 'force-dynamic';

/** Recordings and printables live in /media, outside the public folder, so members' files cannot be opened by address alone. */
export async function GET(req: NextRequest, { params }: { params: { id: string } }) {
  const id = params.id;
  if (!/^[a-z0-9-]{3,60}$/.test(id)) return new Response('Not found', { status: 404 });
  const free = isFree(id);
  if (!free && !(await isMember())) return Response.json({ error: 'member' }, { status: 402 });
  const pdf = id.startsWith('print-'), voice = toVoice(req.nextUrl.searchParams.get('v'));
  let file: Buffer;
  try {
    file = await fs.readFile(path.join(process.cwd(), 'media', pdf ? `${id}.pdf` : `${voice}/${id}.mp3`));
  } catch {
    return new Response('Not found', { status: 404 });
  }
  const h: Record<string, string> = { 'Content-Type': pdf ? 'application/pdf' : 'audio/mpeg', 'Accept-Ranges': 'bytes', 'Cache-Control': free ? 'public, max-age=86400' : 'private, max-age=3600' };
  // Phones ask for audio a piece at a time.
  const m = /^bytes=(\d*)-(\d*)$/.exec(req.headers.get('range') ?? '');
  if (m && (m[1] || m[2])) {
    const size = file.length, from = m[1] ? Number(m[1]) : Math.max(0, size - Number(m[2])), to = m[1] && m[2] ? Math.min(Number(m[2]), size - 1) : size - 1;
    if (from > to || from >= size) return new Response(null, { status: 416, headers: { 'Content-Range': `bytes */${size}` } });
    return new Response(new Uint8Array(file.subarray(from, to + 1)), { status: 206, headers: { ...h, 'Content-Range': `bytes ${from}-${to}/${size}`, 'Content-Length': String(to - from + 1) } });
  }
  return new Response(new Uint8Array(file), { headers: { ...h, 'Content-Length': String(file.length) } });
}
