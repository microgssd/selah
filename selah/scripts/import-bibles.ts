/**
 * Imports KJV, BSB and WEB into MongoDB.
 *
 *   npm run data:fetch            # clone the source repos into ./data
 *   npm run data:check            # parse + validate only, no database
 *   npm run data:import           # write to MongoDB (uses MONGODB_URI)
 *
 * Options:  --dry-run   --bsb <path to bsb.txt>   --data <dir>
 *
 * Collections written (database = MONGODB_DB, default "selah"):
 *   translations  { _id: "kjv", name, year, license, licenseNote, verses }
 *   books         { _id: 43, osis, name, slug, testament, chapters }
 *   verses        { _id: "kjv.43.3.16", t: "kjv", b: 43, c: 3, v: 16, text }
 *
 * Re-running is safe: each translation's verses are replaced in full.
 */
import dotenv from 'dotenv';
import fs from 'node:fs';
import path from 'node:path';
import { MongoClient, type AnyBulkWriteOperation } from 'mongodb';
import { BOOKS } from '../lib/books';

dotenv.config({ path: '.env.local' });
dotenv.config();

type VerseDoc = { _id: string; t: string; b: number; c: number; v: number; text: string };
type TranslationDoc = {
  _id: string;
  name: string;
  shortName: string;
  year: number;
  license: string;
  licenseNote: string;
  verses: number;
};

const args = process.argv.slice(2);
const flag = (name: string) => args.includes(name);
const opt = (name: string) => {
  const i = args.indexOf(name);
  return i >= 0 ? args[i + 1] : undefined;
};

const DATA = path.resolve(opt('--data') ?? 'data');
const BSB_PATH = path.resolve(opt('--bsb') ?? path.join(DATA, 'public-domain-bibles', 'BSB.txt'));
const DRY = flag('--dry-run');

// ---------- midvash/bible-data (KJV, WEB) ----------
function loadMidvash(slug: string): { meta: TranslationDoc; verses: VerseDoc[] } {
  const dir = path.join(DATA, 'bible-data', 'versions', 'en', slug);
  const meta = JSON.parse(fs.readFileSync(path.join(dir, 'metadata.json'), 'utf8'));
  const bible = JSON.parse(fs.readFileSync(path.join(dir, `${slug}.json`), 'utf8'));
  const verses: VerseDoc[] = [];
  for (const book of bible.books) {
    for (const ch of book.chapters) {
      for (const vs of ch.verses) {
        const text = String(vs.text).replace(/ /g, ' ').trim();
        if (!text) continue;
        verses.push({ _id: `${slug}.${book.bookId}.${ch.chapter}.${vs.number}`, t: slug, b: book.bookId, c: ch.chapter, v: vs.number, text });
      }
    }
  }
  return {
    meta: {
      _id: slug,
      name: meta.name,
      shortName: meta.shortName,
      year: meta.year,
      license: meta.license,
      licenseNote: meta.licenseNote ?? '',
      verses: verses.length,
    },
    verses,
  };
}

// ---------- BSB tab-separated text ("Genesis 1:1<TAB>In the beginning…") ----------
const BSB_NAME_FIX: Record<string, string> = { Psalm: 'Psalms' };
function loadBsb(): { meta: TranslationDoc; verses: VerseDoc[] } {
  const byName = new Map(BOOKS.map((b) => [b.name, b]));
  const lines = fs.readFileSync(BSB_PATH, 'utf8').replace(/^﻿/, '').split(/\r?\n/);
  const verses: VerseDoc[] = [];
  let skipped = 0;
  for (const line of lines) {
    const tab = line.indexOf('\t');
    if (tab < 0) continue;
    const ref = line.slice(0, tab).trim();
    const m = ref.match(/^(.+?) (\d+):(\d+)$/);
    if (!m) continue; // header lines
    const name = BSB_NAME_FIX[m[1]] ?? m[1];
    const book = byName.get(name);
    if (!book) throw new Error(`BSB: unknown book name "${m[1]}" in line: ${ref}`);
    const text = line.slice(tab + 1).trim();
    if (!text) {
      skipped++; // BSB leaves out verses missing from the earliest manuscripts (e.g. Matt 17:21)
      continue;
    }
    const c = Number(m[2]);
    const v = Number(m[3]);
    verses.push({ _id: `bsb.${book.id}.${c}.${v}`, t: 'bsb', b: book.id, c, v, text });
  }
  console.log(`  BSB: ${skipped} verses are blank in the source (omitted in the BSB) and were skipped`);
  return {
    meta: {
      _id: 'bsb',
      name: 'Berean Standard Bible',
      shortName: 'BSB',
      year: 2023,
      license: 'public-domain',
      licenseNote: 'Dedicated to the public domain by the Berean Bible Translation Committee (bereanbible.com).',
      verses: verses.length,
    },
    verses,
  };
}

function validate(label: string, verses: VerseDoc[]) {
  const ids = new Set<string>();
  const chapters = new Set<string>();
  for (const v of verses) {
    if (ids.has(v._id)) throw new Error(`${label}: duplicate verse ${v._id}`);
    ids.add(v._id);
    chapters.add(`${v.b}.${v.c}`);
  }
  const expectedChapters = BOOKS.reduce((n, b) => n + b.chapters, 0);
  for (const b of BOOKS) {
    for (let c = 1; c <= b.chapters; c++) {
      if (!chapters.has(`${b.id}.${c}`)) throw new Error(`${label}: missing ${b.name} ${c}`);
    }
  }
  console.log(`  ${label}: ${verses.length} verses, ${chapters.size}/${expectedChapters} chapters OK`);
}

async function main() {
  console.log(`Reading sources from ${DATA}`);
  const sets = [loadMidvash('kjv'), loadBsb(), loadMidvash('web')];
  for (const s of sets) validate(s.meta.shortName, s.verses);

  const john = sets.map((s) => s.verses.find((v) => v.b === 43 && v.c === 3 && v.v === 16));
  john.forEach((v, i) => console.log(`  ${sets[i].meta.shortName} John 3:16 — ${v?.text}`));

  if (DRY) {
    console.log('Dry run: nothing written.');
    return;
  }

  const uri = process.env.MONGODB_URI;
  if (!uri) throw new Error('MONGODB_URI is not set (copy .env.example to .env.local or .env)');
  const client = new MongoClient(uri);
  await client.connect();
  const db = client.db(process.env.MONGODB_DB ?? 'selah');

  try {
    await db.collection('books').deleteMany({});
    await db.collection('books').insertMany(
      BOOKS.map((b) => ({ _id: b.id as unknown as never, osis: b.osis, name: b.name, slug: b.slug, testament: b.testament, chapters: b.chapters })),
    );

    const versesCol = db.collection<VerseDoc>('verses');
    for (const s of sets) {
      const t = s.meta._id;
      await versesCol.deleteMany({ t });
      const BATCH = 2000;
      for (let i = 0; i < s.verses.length; i += BATCH) {
        const ops: AnyBulkWriteOperation<VerseDoc>[] = s.verses.slice(i, i + BATCH).map((doc) => ({ insertOne: { document: doc } }));
        await versesCol.bulkWrite(ops, { ordered: false });
        process.stdout.write(`\r  ${s.meta.shortName}: ${Math.min(i + BATCH, s.verses.length)}/${s.verses.length}`);
      }
      process.stdout.write('\n');
      await db.collection<TranslationDoc>('translations').replaceOne({ _id: t }, s.meta, { upsert: true });
    }

    // Reading: one chapter at a time, in order.
    await versesCol.createIndex({ t: 1, b: 1, c: 1, v: 1 }, { unique: true, name: 'read_order' });
    // Keyword search inside one translation (compound text index: query must filter on t).
    await versesCol.createIndex({ t: 1, text: 'text' }, { name: 'search_text', default_language: 'english' });

    const counts = await versesCol.aggregate([{ $group: { _id: '$t', n: { $sum: 1 } } }]).toArray();
    console.log('Imported:', counts.map((c) => `${c._id}=${c.n}`).join(', '));
  } finally {
    await client.close();
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
