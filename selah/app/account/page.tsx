import type { Metadata } from 'next';
import Account from '@/components/Account';
import Shell from '@/components/Shell';

export const metadata: Metadata = { title: 'My progress', description: 'Your days with God, chapters read, milestones, plans and voice.', robots: { index: false } };
export default function Page() { return <Shell><Account /></Shell>; }
