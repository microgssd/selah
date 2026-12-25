import { membership } from '@/lib/membership';

export const dynamic = 'force-dynamic';
export const GET = async () => Response.json(await membership(), { headers: { 'Cache-Control': 'private, no-store' } });
