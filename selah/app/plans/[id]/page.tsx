import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import PageHead from '@/components/PageHead';
import { PlanView } from '@/components/Plans';
import Shell from '@/components/Shell';
import { PLANS, PLAN_BY_ID } from '@/content/plans';

type P = { params: { id: string } };
export const dynamicParams = false;
export const generateStaticParams = () => PLANS.map((p) => ({ id: p.id }));
export const generateMetadata = ({ params }: P): Metadata => ({ title: PLAN_BY_ID.get(params.id)?.name, description: PLAN_BY_ID.get(params.id)?.short });

export default function Page({ params }: P) {
  const p = PLAN_BY_ID.get(params.id);
  if (!p) notFound();
  return (
    <Shell>
      <PageHead title={p.name} lede={p.short} symbol={p.symbol} />
      <div className="wrap body narrow"><PlanView id={p.id} /></div>
    </Shell>
  );
}
