import type { Metadata } from 'next';
import AskChat from '@/components/AskChat';
import { AppStrip } from '@/components/AppAd';
import SiteHeader from '@/components/SiteHeader';

export const metadata: Metadata = {
  title: 'Selah AI',
  description: 'Ask anything about the Bible, faith or life, and get answers that cite chapter and verse.',
};

export default function AskPage() {
  return (
    <>
      <AppStrip />
      <SiteHeader />
      <AskChat />
    </>
  );
}
