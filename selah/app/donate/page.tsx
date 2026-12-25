import type { Metadata } from 'next';
import Donate from '@/components/Donate';
import PageHead from '@/components/PageHead';
import Shell from '@/components/Shell';

export const metadata: Metadata = { title: 'Support Selah', description: 'Give through PayPal to keep the Bible and every prayer free for everyone.' };
export default function Page() {
  return <Shell><PageHead title="Support Selah" lede="The Bible and the words of every prayer are free for everyone. Your gift helps keep them that way." symbol="heart" /><div className="wrap body"><Donate /></div></Shell>;
}
