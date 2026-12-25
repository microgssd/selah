import type { Metadata } from 'next';
import Login from '@/components/Login';
import Shell from '@/components/Shell';

export const metadata: Metadata = { title: 'Sign in', description: 'Sign in with Google or an email code to keep your progress on every device.' };
export default function Page() { return <Shell><Login /></Shell>; }
