import type { Metadata } from 'next';
import PageHead from '@/components/PageHead';
import Shell from '@/components/Shell';
import Listen from '@/components/Listen';

export const metadata: Metadata = { title: 'Listen', description: 'Hymns, worship and quiet music to read, pray and rest with.' };

export default function Page() {
  return (
    <Shell>
      <PageHead title={'Listen'} lede={'Hymns, worship and quiet music to read, pray and rest with.'} symbol="music" />
      <Listen />
    </Shell>
  );
}
