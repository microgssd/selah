/** Browser features that differ between the Next.js site and the single-page build in /web. */
import { iso, today } from '@/lib/church-year';
import type { VoiceId } from '@/content/voices';
import type { PlanId } from '@/content/membership';
import { ACCOUNTS } from './auth-client';
import type { Membership } from './membership';
import type { ChatMessage, Citation } from './selah-tools';

/** True inside the Android app, where there is no app to advertise. */
export const IS_APP = false;
export const here = () => location.pathname + location.search;
export const query = (k: string) => new URLSearchParams(location.search).get(k);
export const shareUrl = (path: string) => location.origin + path;
export const canNotify = () => typeof Notification !== 'undefined';
export const AI_READY = ACCOUNTS && !!process.env.NEXT_PUBLIC_AI;
export const AI_NEEDS_ACCOUNT = true;

export async function saveFile(blob: Blob, name: string) {
  const f = new File([blob], name, { type: blob.type });
  if (navigator.canShare?.({ files: [f] }) && matchMedia('(pointer: coarse)').matches) return navigator.share({ files: [f] });
  const u = URL.createObjectURL(blob), a = document.createElement('a');
  a.href = u; a.download = name; a.click();
  setTimeout(() => URL.revokeObjectURL(u), 2000);
}
export type AskReply = { status: number; data: { answer?: string; citations?: Citation[]; remaining?: number; error?: string } };
/** Reads the answer as it is written. Each line is a small JSON message; see app/api/ask/route.ts. */
export async function askSelahAI(messages: ChatMessage[], translation: string, onText?: (t: string) => void): Promise<AskReply> {
  const res = await fetch('/api/ask', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ translation, messages, day: iso(today()) }) });
  if (!res.ok) return { status: res.status, data: await res.json().catch(() => ({ error: 'Something went wrong. Please try again.' })) };
  const read = res.body!.getReader(), dec = new TextDecoder();
  let buf = '', text = '', out: AskReply | null = null;
  const line = (l: string) => {
    if (!l.trim()) return;
    const m = JSON.parse(l);
    if (m.x) { text = ''; onText?.(''); } else if (m.t) { text += m.t; onText?.(text); } else if (m.done) out = { status: 200, data: m.done }; else if (m.error) out = { status: 502, data: { error: m.error } };
  };
  for (;;) {
    const { done, value } = await read.read();
    buf += dec.decode(value, { stream: !done });
    const ls = buf.split('\n');
    buf = ls.pop()!;
    ls.forEach(line);
    if (done) { line(buf); break; }
  }
  return out ?? { status: 502, data: { error: 'The answer was cut short. Please ask again.' } };
}

/* Only the Android app has these two. */
export type Offline = { saved(v: VoiceId): Promise<Set<string>>; save(ids: string[], v: VoiceId, step: (n: number) => void): Promise<void>; clear(): Promise<void> };
export const offline: Offline | null = null as Offline | null;
/** Reminders that the phone itself delivers. */
export type Phone = { allowed(): boolean; ask(): void };
export const phone: Phone | null = null as Phone | null;

/* ---------- Membership, recordings and members' words ---------- */
export type Member = Pick<Membership, 'signedIn' | 'member' | 'plan' | 'status' | 'until' | 'owner' | 'family' | 'open'>;
/** True only in the single-page preview, where people can switch between the free and member views. */
export const PREVIEW = false;
export const setPreviewMember = (_on: boolean) => {};
export async function getMember(): Promise<Member> {
  const r = await fetch('/api/membership');
  if (!r.ok) throw new Error('membership');
  return r.json();
}
export const asset = (path: string) => path;
export const mediaUrl = async (id: string, voice: VoiceId) => `/api/media/${id}?v=${voice}`;
/** Opens another site: a new tab here, the phone's browser in the app. */
export const openOut = (url: string) => { window.open(url, '_blank', 'noopener'); };
/** The short film on the app page. */
export const VIDEO = '/app/selah-app.mp4';
export const getApp = (url: string) => { location.href = url; };
export async function openFile(id: string, _name: string) { location.href = `/api/media/${id}`; }

export class MemberOnly extends Error {}
async function words<T>(url: string): Promise<T> {
  const r = await fetch(url);
  if (r.status === 402) throw new MemberOnly();
  if (!r.ok) throw new Error('words');
  return r.json();
}
export const loadDay = (journey: string, day: number) => words<{ ref: string; text: string; act: string }>(`/api/journey/${journey}/${day}`);
export const loadSleep = async (id: string) => (await words<{ text: string[] }>(`/api/sleep/${id}`)).text;

const script = (src: string) => new Promise<void>((ok, no) => {
  if (document.querySelector(`script[src="${src}"]`)) return ok();
  const s = document.createElement('script');
  s.src = src; s.onload = () => ok(); s.onerror = () => { s.remove(); no(new Error('script')); };
  document.head.append(s);
});
/* eslint-disable @typescript-eslint/no-explicit-any */
/** Opens the payment window. Resolves 'paid' when the provider says it is complete; access itself comes from the webhook. */
export async function startCheckout(plan: PlanId): Promise<'paid' | 'closed' | { error: string }> {
  const r = await fetch(`/api/membership/checkout?plan=${plan}`, { method: 'POST' });
  const d = await r.json();
  if (!r.ok) return { error: d.error ?? 'Something went wrong.' };
  const w = window as any;
  try {
    if (d.kind === 'paddle') {
      await script('https://cdn.paddle.com/paddle/v2/paddle.js');
      return await new Promise((done) => {
        let paid = false;
        const eventCallback = (e: any) => { if (e.name === 'checkout.completed') paid = true; if (e.name === 'checkout.closed') done(paid ? 'paid' : 'closed'); };
        if (d.sandbox) w.Paddle.Environment.set('sandbox');
        if (w.Paddle.Initialized) w.Paddle.Update({ eventCallback }); else w.Paddle.Initialize({ token: d.token, eventCallback });
        w.Paddle.Checkout.open({ items: [{ priceId: d.price, quantity: 1 }], customer: { email: d.email }, customData: { userId: d.userId }, settings: { theme: document.documentElement.dataset.tone === 'night' ? 'dark' : 'light' } });
      });
    }
    await script('https://checkout.razorpay.com/v1/checkout.js');
    return await new Promise((done) => new w.Razorpay({ key: d.key, subscription_id: d.subscription, name: 'Selah Plus', prefill: { email: d.email, name: d.name }, theme: { color: '#7B1424' }, handler: () => done('paid'), modal: { ondismiss: () => done('closed') } }).open());
  } catch {
    return { error: 'The payment window could not open. Check your connection or ad blocker, then try again.' };
  }
}
export async function manage(what: 'cancel' | 'billing'): Promise<{ error?: string; url?: string; until?: number }> {
  return (await fetch(`/api/membership/manage?do=${what}`, { method: 'POST' })).json();
}
export async function saveFamily(emails: string[]): Promise<{ error?: string; family?: string[] }> {
  return (await fetch('/api/membership/family', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ emails }) })).json();
}
