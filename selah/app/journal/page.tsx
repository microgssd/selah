import type { Metadata } from 'next';
import PageHead from '@/components/PageHead';
import Shell from '@/components/Shell';
import Journal from '@/components/Journal';

export const metadata: Metadata = { title: 'Prayer list', description: 'Write down what you are asking for, and notice when the answer comes.' };

export default function Page() {
  return (
    <Shell>
      <PageHead title={'Prayer list'} lede={'Write down what you are asking for, and notice when the answer comes.'} symbol="pen" />
      <div className="wrap body"><Journal /></div>
    </Shell>
  );
}
