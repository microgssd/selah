import type { Metadata } from 'next';
import PageHead from '@/components/PageHead';
import PrintList from '@/components/PrintList';
import Shell from '@/components/Shell';

export const metadata: Metadata = { title: 'Printables', description: 'A prayer journal, a Lent path, a Bible coloring book and table graces to print at home.' };

export default function Page() {
  return (
    <Shell>
      <PageHead title="Printables" lede="For the fridge, the kitchen table and Sunday school." symbol="pen" />
      <div className="wrap body"><PrintList /></div>
    </Shell>
  );
}
