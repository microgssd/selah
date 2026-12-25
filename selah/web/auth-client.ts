/** Sign-in for the preview build: it looks and behaves like the real thing, but the "account" lives only in this browser. */
import { useSyncExternalStore } from 'react';

export type User = { id: string; name: string; email: string; image?: string | null };
type Session = { data: { user: User } | null; isPending: boolean };
export const ACCOUNTS = true, GOOGLE = true, DEMO = true;
const KEY = 'selah:preview-user';
let now: Session = { data: (() => { try { const u = JSON.parse(localStorage.getItem(KEY) || 'null'); return u?.email ? { user: u } : null; } catch { return null; } })(), isPending: false };
const subs = new Set<() => void>();
const set = (u: User | null) => { now = { data: u ? { user: u } : null, isPending: false }; try { if (u) localStorage.setItem(KEY, JSON.stringify(u)); else localStorage.removeItem(KEY); } catch {} subs.forEach((f) => f()); };
const wait = () => new Promise((ok) => setTimeout(ok, 500));
export const useSession = () => useSyncExternalStore((f) => { subs.add(f); return () => { subs.delete(f); }; }, () => now);
export const sendCode = async (_email: string): Promise<string | null> => { await wait(); return null; };
export const verifyCode = async (email: string, _code: string): Promise<string | null> => { await wait(); const n = email.split('@')[0].replace(/[._\d]+/g, ' ').trim(); set({ id: 'preview', email, name: n ? n[0].toUpperCase() + n.slice(1) : 'Friend' }); return null; };
export const googleSignIn = async (_next: string): Promise<string | null> => { await wait(); set({ id: 'preview', email: 'you@example.com', name: 'Friend' }); return null; };
export const setName = async (name: string): Promise<string | null> => { if (now.data) set({ ...now.data.user, name }); return null; };
export const signOut = async () => set(null);
export const deleteAccount = async (): Promise<string | null> => { set(null); return null; };
export const makePass = async (): Promise<string | null> => null;
export const usePass = async (_t: string): Promise<string | null> => null;
export function openSignIn(reason?: string) { window.dispatchEvent(new CustomEvent('selah:signin', { detail: { reason } })); }
export function promptOneTap() {}
