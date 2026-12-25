import 'server-only';
import { Pool, type QueryResultRow } from 'pg';

/** Selah keeps accounts, progress, memberships and Selah AI limits in one Postgres database (Supabase). */
export const dbUrl = () => process.env.DATABASE_URL || process.env.POSTGRES_URL || '';
export const accountsReady = () => !!dbUrl() && !!process.env.BETTER_AUTH_SECRET;

// One small pool per server process, kept across hot reloads in dev.
const g = globalThis as unknown as { _selahPg?: Pool };
export function pool(): Pool {
  if (!g._selahPg) {
    const raw = dbUrl();
    if (!raw) throw new Error('DATABASE_URL is not set. Copy .env.example to .env.local and fill it in.');
    const u = new URL(raw), local = ['localhost', '127.0.0.1'].includes(u.hostname);
    u.search = ''; // the certificate choice below replaces ?sslmode=
    // Always encrypted. Add Supabase's certificate as DATABASE_CA to check the server's identity too.
    const ssl = local ? false : process.env.DATABASE_CA ? { ca: process.env.DATABASE_CA.replace(/\\n/g, '\n') } : { rejectUnauthorized: false };
    g._selahPg = new Pool({ connectionString: u.toString(), ssl, max: 4, idleTimeoutMillis: 10_000, connectionTimeoutMillis: 10_000 });
    g._selahPg.on('error', (e) => console.error('database connection dropped', e.message));
  }
  return g._selahPg;
}
export const sql = async <T extends QueryResultRow>(text: string, values: unknown[] = []): Promise<T[]> => (await pool().query<T>(text, values)).rows;
