import type { Metadata } from 'next';
import PageHead from '@/components/PageHead';
import Shell from '@/components/Shell';
import Walk from '@/components/Walk';

export const metadata: Metadata = { title: 'My daily walk', description: 'Six small habits. Do one today, and another tomorrow.' };

export default function Page() {
  return (
    <Shell>
      <PageHead title={'My daily walk'} lede={'Six small habits. Do one today, and another tomorrow.'} symbol="steps" />
      <div className="wrap body"><Walk /></div>
    </Shell>
  );
}
