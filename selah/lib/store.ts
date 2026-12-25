'use client';

/**
 * Everything a visitor saves (highlights, plans, prayers, habits, reminders) lives on
 * their device first, one small record per key: { v: value, t: time saved }.
 * When they are signed in, components/Sync.tsx merges it with their account; the newest record wins.
 */
import { useCallback, useEffect, useState } from 'react';

export type Rec = { v: unknown; t: number };
export type Data = Record<string, Rec>;
const KEY = 'selah:data';

export function readAll(): Data {
  try {
    return JSON.parse(localStorage.getItem(KEY) || '{}') as Data;
  } catch {
    return {};
  }
}
function writeAll(d: Data) {
  try {
    localStorage.setItem(KEY, JSON.stringify(d));
  } catch {}
  window.dispatchEvent(new Event('selah:data'));
}
export function setItem(k: string, v: unknown) {
  const d = readAll();
  d[k] = { v, t: Date.now() };
  writeAll(d);
  window.dispatchEvent(new Event('selah:changed'));
}
export function merge(a: Data, b: Data): Data {
  const out = { ...a };
  for (const k of Object.keys(b)) if (!out[k] || b[k].t > out[k].t) out[k] = b[k];
  return out;
}
export function mergeIn(b: Data) {
  writeAll(merge(readAll(), b));
}

function useData(): Data | null {
  const [d, set] = useState<Data | null>(null);
  useEffect(() => {
    const f = () => set(readAll());
    f();
    window.addEventListener('selah:data', f);
    window.addEventListener('storage', f);
    return () => {
      window.removeEventListener('selah:data', f);
      window.removeEventListener('storage', f);
    };
  }, []);
  return d;
}
/** One saved value. `ready` is false until the browser has loaded it. */
export function useItem<T>(k: string, fallback: T): [T, (v: T) => void, boolean] {
  const d = useData();
  const set = useCallback((v: T) => setItem(k, v), [k]);
  const v = d?.[k]?.v;
  return [v === undefined || v === null ? fallback : (v as T), set, d !== null];
}
/** Every saved value whose key starts with a prefix. */
export function useItems<T>(prefix: string): [Record<string, T>, boolean] {
  const d = useData();
  const out: Record<string, T> = {};
  if (d) for (const k of Object.keys(d)) if (k.startsWith(prefix) && d[k].v !== null) out[k.slice(prefix.length)] = d[k].v as T;
  return [out, d !== null];
}
/** The current time, null until running in the browser. */
export function useNow(ms = 30_000): Date | null {
  const [n, set] = useState<Date | null>(null);
  useEffect(() => {
    set(new Date());
    const i = setInterval(() => set(new Date()), ms);
    return () => clearInterval(i);
  }, [ms]);
  return n;
}
