import type { Metadata } from 'next';
import AppPage from '@/components/AppPage';
import Shell from '@/components/Shell';

export const metadata: Metadata = { title: 'The Selah app', description: 'Selah for Android: reminders, the whole Bible offline and prayers that keep playing. iPhone coming soon.' };
export default function Page() { return <Shell><AppPage /></Shell>; }
