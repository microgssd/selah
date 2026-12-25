import type { Metadata } from 'next';
import { JourneyList } from '@/components/Journeys';
import PageHead from '@/components/PageHead';
import { PlusBand } from '@/components/Plus';
import Shell from '@/components/Shell';

export const metadata: Metadata = { title: 'Journeys', description: 'Guided days of prayer with audio: Lent, peace, grief, thanks, marriage and first steps.' };

export default function Page() {
  return (
    <Shell>
      <PageHead title="Journeys" lede="A few minutes a day, with a voice to guide you. Start wherever you are." symbol="path" />
      <div className="wrap body"><JourneyList /></div>
      <PlusBand />
    </Shell>
  );
}
