import { MongoClient, type Db } from 'mongodb';

// One MongoClient per server process (kept across hot reloads in dev).
// The driver connects lazily on the first query, so creating it is cheap.
const g = globalThis as unknown as { _selahMongo?: MongoClient };

export function mongoClient(): MongoClient {
  const uri = process.env.MONGODB_URI;
  if (!uri) throw new Error('MONGODB_URI is not set. Copy .env.example to .env.local and fill it in.');
  if (!g._selahMongo) g._selahMongo = new MongoClient(uri, { maxPoolSize: 10 });
  return g._selahMongo;
}

export const DB_NAME = () => process.env.MONGODB_DB ?? 'selah';

export async function getDb(): Promise<Db> {
  return mongoClient().db(DB_NAME());
}
