import { useEffect } from 'react';
import { mergeIn, readAll, type Data } from '@/lib/store';
import { use } from './claude';

/** Keeps saved data in step across a person's devices, in a place only they can read. One document per kind of data; the newest record wins. */
const kind = (k: string) => k.split(':')[0];
export default function Sync() {
  useEffect(() => {
    let dead = false, timer: ReturnType<typeof setTimeout>, off: (() => void) | undefined;
    const sent: Record<string, string> = {};
    const start = async () => {
      const [db, user] = await Promise.all([use('db'), use('user')]);
      const id = db && user ? await user.id?.() : null;
      if (!id || dead) return;
      const col = db.collection(`data/users/${id}`);
      let ready = false, busy = false, again = false;
      const save = async () => {
        if (!ready || dead) return;
        if (busy) { again = true; return; }
        busy = true;
        const by: Record<string, Data> = {};
        for (const [k, r] of Object.entries(readAll())) (by[kind(k)] ??= {})[k] = r;
        for (const [k, d] of Object.entries(by)) {
          const j = JSON.stringify(d);
          if (sent[k] === j) continue;
          try { await col.doc(k).set({ j }); sent[k] = j; } catch {}
        }
        busy = false;
        if (again) { again = false; save(); }
      };
      off = col.onSnapshot((snap: { docs: { id: string; data(): { j?: string } }[]; metadata?: { fromCache?: boolean } }) => {
        const all: Data = {};
        for (const d of snap.docs) { const j = d.data()?.j; if (typeof j !== 'string') continue; sent[d.id] = j; try { Object.assign(all, JSON.parse(j)); } catch {} }
        const mine = readAll();
        if (Object.keys(all).some((k) => !mine[k] || all[k].t > mine[k].t)) mergeIn(all);
        if (!snap.metadata?.fromCache && !ready) { ready = true; save(); }
      }, () => {});
      const soon = () => { clearTimeout(timer); timer = setTimeout(save, 1200); };
      addEventListener('selah:changed', soon);
      const prev = off;
      off = () => { prev?.(); removeEventListener('selah:changed', soon); };
    };
    start().catch(() => {});
    return () => { dead = true; clearTimeout(timer); off?.(); };
  }, []);
  return null;
}
