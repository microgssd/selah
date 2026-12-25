import Link from 'next/link';
import { chapterHref, parseReference } from '@/lib/reference';

/** A Bible reference that opens in the reader. */
export default function Ref({ r, t, children }: { r: string; t?: string; children?: React.ReactNode }) {
  const p = parseReference(r);
  if (!p) return <>{children ?? r}</>;
  return <Link className="ref-link" href={chapterHref(p.book.id, p.chapter, t, p.verse)}>{children ?? r.replace('-', '–').replace(/^Psalms/, 'Psalm')}</Link>;
}
export function Refs({ list }: { list: string[] }) {
  return <p className="refs">{list.map((r) => <Ref key={r} r={r} />)}</p>;
}
