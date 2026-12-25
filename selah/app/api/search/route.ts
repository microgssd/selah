import { NextResponse, type NextRequest } from 'next/server';
import { siteSearch } from '@/lib/site-search';
import { toTranslation } from '@/lib/translations';

export const dynamic = 'force-dynamic';

export async function GET(req: NextRequest) {
  const p = req.nextUrl.searchParams;
  return NextResponse.json(await siteSearch(p.get('q')?.trim() ?? '', toTranslation(p.get('t'))));
}
