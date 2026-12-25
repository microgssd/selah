'use client';

import { useSyncExternalStore } from 'react';
import { isFree } from '@/content/membership';
import { getMember, type Member } from './platform';

const NONE: Member = { signedIn: false, member: false, plan: null, status: null, until: null, owner: false, family: [], open: false };
let now: Member & { ready: boolean } = { ...NONE, ready: false };
const start = now;
const subs = new Set<() => void>();
let asked: Promise<void> | null = null;

/** Asks the server again, for example after a payment. */
export function refreshMember(): Promise<void> {
  asked = getMember().then((m) => { now = { ...m, ready: true }; }, () => { now = { ...NONE, ready: true }; }).then(() => subs.forEach((f) => f()));
  return asked;
}
const sub = (f: () => void) => { subs.add(f); if (!asked) refreshMember(); return () => { subs.delete(f); }; };
export const useMember = () => useSyncExternalStore(sub, () => now, () => start);
export const isMemberNow = () => now.member;
export const canHear = (id: string) => now.member || isFree(id);

/** Shows the small "part of Selah Plus" sheet. */
export const askToJoin = (what: string) => window.dispatchEvent(new CustomEvent('selah:join', { detail: what }));
