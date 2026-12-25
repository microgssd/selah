import type { Metadata } from 'next';
import PageHead from '@/components/PageHead';
import Shell from '@/components/Shell';
import RemindersPanel from '@/components/RemindersPanel';

export const metadata: Metadata = { title: 'Reminders', description: 'Choose what you want to remember, and let your phone do the rest.' };

export default function Page() {
  return (
    <Shell>
      <PageHead title={'Reminders'} lede={'Choose what you want to remember, and let your phone do the rest.'} symbol="bell" />
      <div className="wrap body"><RemindersPanel /></div>
    </Shell>
  );
}
