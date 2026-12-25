import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import PageHead from '@/components/PageHead';
import { HourService, HourTime } from '@/components/PrayerTimes';
import Shell from '@/components/Shell';
import { HOURS } from '@/content/prayers';

export const dynamicParams = false;
export const generateStaticParams = () => HOURS.map((h) => ({ hour: h.id }));
export const generateMetadata = ({ params }: { params: { hour: string } }): Metadata => {
  const h = HOURS.find((x) => x.id === params.hour);
  return { title: h?.name, description: h?.about };
};

export default function Page({ params }: { params: { hour: string } }) {
  const i = HOURS.findIndex((x) => x.id === params.hour);
  if (i < 0) notFound();
  const h = HOURS[i], next = HOURS[(i + 1) % 4];
  return (
    <Shell>
      <PageHead title={h.name} lede={h.about} symbol={h.symbol}>
        <p className="when">Your time: <HourTime id={h.id} />. The old name for it is {h.old}. It takes about five minutes.</p>
      </PageHead>
      <div className="wrap body narrow">
        <HourService h={h} />
        <p className="after">Next: <Link href={`/prayer/${next.id}`}>{next.name}</Link>, or <Link href="/prayer">change your times</Link>.</p>
      </div>
    </Shell>
  );
}
