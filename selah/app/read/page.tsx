import type { Metadata } from 'next';
import Link from 'next/link';
import PageHead from '@/components/PageHead';
import Shell from '@/components/Shell';
import { BOOK_GROUPS, BOOK_GUIDE } from '@/content/learn';
import { BOOKS } from '@/lib/books';

export const metadata: Metadata = { title: 'The Bible', description: 'All 66 books in the King James Version, Berean Standard Bible and World English Bible.' };

export default function Page() {
  return (
    <Shell>
      <PageHead title="The Bible" lede="All 66 books in three translations: King James, Berean Standard and World English." symbol="book">
        <p className="row"><Link className="btn btn-sun" href="/read/john/1">New here? Start with John</Link><Link className="btn btn-line" href="/plans">Follow a plan</Link></p>
      </PageHead>
      <div className="wrap body">
        {BOOK_GROUPS.map((g) => (
          <section key={g.name} className="library">
            <h2>{g.name}</h2>
            <ul>
              {BOOKS.filter((b) => b.id >= g.from && b.id <= g.to).map((b) => (
                <li key={b.id}><Link href={`/read/${b.slug}/1`}><b>{b.name}</b><span>{BOOK_GUIDE.get(b.id)}</span><small>{b.chapters} {b.chapters === 1 ? 'chapter' : 'chapters'}</small></Link></li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </Shell>
  );
}
