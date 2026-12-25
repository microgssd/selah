import Link from 'next/link';
import PageHead from '@/components/PageHead';
import Shell from '@/components/Shell';

export default function NotFound() {
  return (
    <Shell>
      <PageHead title="We couldn’t find that page" lede="The address may be mistyped, or that chapter may not exist. Try the search at the top, or start from here." symbol="path">
        <p className="row"><Link className="btn btn-sun" href="/">Go to the home page</Link><Link className="btn btn-line" href="/read">Open the Bible</Link></p>
      </PageHead>
    </Shell>
  );
}
