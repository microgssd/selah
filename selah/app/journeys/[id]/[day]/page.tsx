import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { JourneyDay } from '@/components/Journeys';
import Shell from '@/components/Shell';
import { JOURNEYS, JOURNEY_BY_ID } from '@/content/journeys';

type P = { params: { id: string; day: string } };
export const dynamicParams = false;
export const generateStaticParams = () => JOURNEYS.flatMap((j) => j.titles.map((_, i) => ({ id: j.id, day: String(i + 1) })));
export const generateMetadata = ({ params }: P): Metadata => ({ title: `${JOURNEY_BY_ID.get(params.id)?.titles[Number(params.day) - 1]}: ${JOURNEY_BY_ID.get(params.id)?.name}` });

export default function Page({ params }: P) {
  const j = JOURNEY_BY_ID.get(params.id), n = Number(params.day);
  if (!j || !j.titles[n - 1]) notFound();
  return (
    <Shell>
      <div className="wrap body narrow">
        <p className="crumb"><Link href={`/journeys/${j.id}`}>{j.name}</Link>, day {n} of {j.days}</p>
        <h1 className="day-h">{j.titles[n - 1]}</h1>
        <JourneyDay id={j.id} n={n} />
      </div>
    </Shell>
  );
}
