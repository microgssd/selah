import type { Metadata } from 'next';
import Shell from '@/components/Shell';
import SleepList from '@/components/SleepList';
import Symbol from '@/components/Symbol';

export const metadata: Metadata = { title: 'Sleep', description: 'Slow Bible stories and night psalms, with rain, the sea or soft chords, and a timer.' };

export default function Page() {
  return (
    <Shell>
      <div className="night-page">
        <div className="wrap">
          <header><Symbol s="moon" size={130} /><h1>Sleep</h1><p>Slow stories and night psalms, read softly. Set the timer, turn the phone face down, and let the day go.</p></header>
          <SleepList />
        </div>
      </div>
    </Shell>
  );
}
