import type { Metadata } from 'next';
import PageHead from '@/components/PageHead';
import Shell from '@/components/Shell';
import { PlanList } from '@/components/Plans';

export const metadata: Metadata = { title: 'Reading plans', description: 'A clear next step for every day, from one week to one year.' };

export default function Page() {
  return (
    <Shell>
      <PageHead title={'Reading plans'} lede={'A clear next step for every day, from one week to one year.'} symbol="path" />
      <div className="wrap body"><PlanList /></div>
    </Shell>
  );
}
