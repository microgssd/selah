import type { Metadata } from 'next';
import PageHead from '@/components/PageHead';
import Shell from '@/components/Shell';
import Memorize from '@/components/Memorize';

export const metadata: Metadata = { title: 'Memorize a verse', description: 'Five small steps from reading it to knowing it by heart.' };

export default function Page() {
  return (
    <Shell>
      <PageHead title={'Memorize a verse'} lede={'Five small steps from reading it to knowing it by heart.'} symbol="brain" />
      <div className="wrap body"><Memorize /></div>
    </Shell>
  );
}
