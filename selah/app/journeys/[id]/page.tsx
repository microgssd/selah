import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { JourneyDays } from '@/components/Journeys';
import PageHead from '@/components/PageHead';
import Shell from '@/components/Shell';
import { JOURNEYS, JOURNEY_BY_ID } from '@/content/journeys';

type P = { params: { id: string } };
export const dynamicParams = false;
export const generateStaticParams = () => JOURNEYS.map((j) => ({ id: j.id }));
export const generateMetadata = ({ params }: P): Metadata => ({ title: JOURNEY_BY_ID.get(params.id)?.name, description: JOURNEY_BY_ID.get(params.id)?.short });

export default function Page({ params }: P) {
  const j = JOURNEY_BY_ID.get(params.id);
  if (!j) notFound();
  return (
    <Shell>
      <PageHead title={j.name} lede={j.short} symbol={j.symbol} />
      <div className="wrap body narrow"><JourneyDays id={j.id} /></div>
    </Shell>
  );
}
