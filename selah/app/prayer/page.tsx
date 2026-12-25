import type { Metadata } from 'next';
import PageHead from '@/components/PageHead';
import Shell from '@/components/Shell';
import Link from 'next/link';
import { HourList } from '@/components/PrayerTimes';

export const metadata: Metadata = { title: 'Prayer times', description: 'Four short pauses to turn the day toward God. Set the times that fit your life.' };

export default function Page() {
  return (
    <Shell>
      <PageHead title={'Prayer times'} lede={'Four short pauses to turn the day toward God. Set the times that fit your life.'} symbol="sunrise" />
      <div className="wrap body">
        <HourList />
        <div className="columns note">
          <p>Daniel prayed three times a day. The first Christians kept the Jewish hours of prayer, and monks later built whole days around them. These four are a gentle version for people with jobs and families.</p>
          <p>There are no fixed hours you must keep. Choose times you can really manage. Miss one, and simply begin again at the next. <Link href="/reminders">Set up reminders on your phone</Link>.</p>
        </div>
      </div>
    </Shell>
  );
}
