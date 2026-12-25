'use client';

import { useEffect } from 'react';
import { useSession } from '@/lib/auth-client';
import { mergeIn, readAll } from '@/lib/store';

/** Keeps saved data in step with the account while someone is signed in. */
export default function Sync() {
  const { data } = useSession();
  const id = data?.user?.id;
  useEffect(() => {
    if (!id) return;
    let timer: ReturnType<typeof setTimeout>;
    const run = async () => {
      try {
        const res = await fetch('/api/sync', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(readAll()) });
        if (res.ok) mergeIn(await res.json());
      } catch {}
    };
    const soon = () => { clearTimeout(timer); timer = setTimeout(run, 1500); };
    run();
    window.addEventListener('selah:changed', soon);
    window.addEventListener('focus', soon);
    return () => { clearTimeout(timer); window.removeEventListener('selah:changed', soon); window.removeEventListener('focus', soon); };
  }, [id]);
  return null;
}
