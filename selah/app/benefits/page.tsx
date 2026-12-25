import type { Metadata } from 'next';
import Benefits from '@/components/Benefits';
import PageHead from '@/components/PageHead';
import Shell from '@/components/Shell';

export const metadata: Metadata = { title: 'Member benefits', description: 'Everything in Selah Plus, with a way into each part.' };
export default function Page() {
  return <Shell><PageHead title="Member benefits" lede="Eight things that come with Selah Plus, and a way into each one." symbol="crown" /><div className="wrap body"><Benefits /></div></Shell>;
}
