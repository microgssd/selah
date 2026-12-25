import type { Metadata } from 'next';
import PageHead from '@/components/PageHead';
import Plus from '@/components/Plus';
import Shell from '@/components/Shell';

export const metadata: Metadata = { title: 'Selah Plus', description: 'Every prayer recorded, guided journeys, sleep stories and more. Free for seven days.' };

export default function Page() {
  return (
    <Shell>
      <PageHead title="Selah Plus" lede="A voice to pray with, morning and night, and a path that helps you come back tomorrow." symbol="key" />
      <div className="wrap body"><Plus /></div>
    </Shell>
  );
}
