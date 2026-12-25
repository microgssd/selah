import type { Metadata } from 'next';
import PageHead from '@/components/PageHead';
import Shell from '@/components/Shell';
import CalendarView, { SeasonPanel } from '@/components/CalendarView';

export const metadata: Metadata = { title: 'The Christian year', description: 'Every feast, fast and season, with dates worked out for any year.' };

export default function Page() {
  return (
    <Shell>
      <PageHead title={'The Christian year'} lede={'Every feast, fast and season, with dates worked out for any year.'} symbol="calendar" />
      <div className="wrap body">
        <SeasonPanel />
        <CalendarView />
      </div>
    </Shell>
  );
}
