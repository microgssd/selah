import type { Metadata } from 'next';
import DailyFive from '@/components/DailyFive';
import HabitPath from '@/components/HabitPath';
import Shell from '@/components/Shell';

export const metadata: Metadata = { title: 'The Daily Five', description: 'Five minutes with God every day: be still, listen, think and pray. With a plan and a path that help it become a habit.' };

export default function Page() {
  return (
    <Shell>
      <section className="five-band"><div className="wrap narrow"><h1>The Daily Five</h1><DailyFive /></div></section>
      <div className="wrap body habit"><HabitPath /></div>
    </Shell>
  );
}
