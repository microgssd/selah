import type { Metadata } from 'next';
import PageHead from '@/components/PageHead';
import Shell from '@/components/Shell';
import Quiz from '@/components/Quiz';

export const metadata: Metadata = { title: 'Bible quiz', description: 'Five new questions every day, and more whenever you like.' };

export default function Page() {
  return (
    <Shell>
      <PageHead title={'Bible quiz'} lede={'Five new questions every day, and more whenever you like.'} symbol="question" />
      <div className="wrap body"><Quiz /></div>
    </Shell>
  );
}
