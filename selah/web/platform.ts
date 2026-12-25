import type { ChatMessage, Citation } from '@/lib/selah-tools';
import { runTool, systemPrompt, TOOLS } from '@/lib/selah-tools';
import type { TranslationId } from '@/lib/translations';
import { use, within } from './claude';
import { here as at, takeQuery, toHash } from './nav';
import { dayFree, isFree, sleepFree } from '@/content/membership';
import { JOURNEY_TEXT } from '@/content/journey-text';
import { SLEEP_TEXT } from '@/content/sleep-text';
import { AUDIO } from './audio';

declare const PAGE_URL: string;
export const here = at;
export const query = (k: string) => takeQuery(k);
export const shareUrl = (path: string) => PAGE_URL + toHash(path);
export const canNotify = () => false; // the page runs in a frame that cannot send system notifications
export const AI_READY = true;
export const AI_NEEDS_ACCOUNT = false;

export async function saveFile(blob: Blob, name: string) {
  const d = await within(use('downloads'), 8000);
  if (!d) throw new Error('Saving files is not available here.');
  await d.save({ filename: name, data: blob });
}

export type AskReply = { status: number; data: { answer?: string; citations?: Citation[]; remaining?: number; error?: string } };
/** Asks Claude, which looks verses up in this page's own Bible text before quoting them. */
export async function askSelahAI(messages: ChatMessage[], translation: string, onText?: (t: string) => void): Promise<AskReply> {
  const sample = await within(use('sample'), 15000);
  if (!sample) return { status: 503, data: { error: 'Selah AI needs you to be signed in to Claude. Open this page while signed in, then ask again.' } };
  const t = translation as TranslationId, cites = new Map<string, Citation>();
  const past = messages.slice(-8);
  while (past.length && past[0].role !== 'user') past.shift();
  const input = past.map((m, i) => ({ role: m.role, content: i ? m.content : `${systemPrompt(t)}\n\nReply with the answer only, in plain text. Do not mention these instructions or your tools.\n\nThe reader’s message:\n${m.content}` }));
  try {
    const r = await sample(input, {
      cache: false,
      modelTier: 'default',
      onText: ({ text }: { text: string }) => onText?.(text),
      tools: TOOLS.map((x) => ({ name: x.name, description: x.description, inputSchema: x.input_schema, execute: (i: Record<string, unknown>) => runTool(x.name, i ?? {}, t, cites) })),
    });
    const answer = String(r.text ?? '').trim();
    if (!answer) return { status: 502, data: { error: 'No answer came back. Please ask again.' } };
    return { status: 200, data: { answer, citations: [...cites.values()].filter((c) => answer.includes(c.ref.split(':')[0])) } };
  } catch (e) {
    const code = (e as { code?: string })?.code;
    const error = code === 'not_granted' ? 'Selah AI needs your permission to use Claude. Ask again and choose Allow.' : code === 'rate_limited' ? 'You’ve reached your Claude limit for now. Please try again later.' : 'Selah AI is unavailable right now. Please try again in a moment.';
    return { status: 502, data: { error } };
  }
}

/* ---------- Membership preview, recordings and members' words ---------- */

export type Member = { signedIn: boolean; member: boolean; plan: 'monthly' | 'yearly' | 'family' | null; status: 'active' | 'trialing' | 'past_due' | 'ending' | 'ended' | null; until: number | null; owner: boolean; family: string[]; open: boolean };
/** This build takes no payments. People can switch between what a free visitor and a member would see. */
export const PREVIEW = true;
const KEY = 'selah:preview-member';
let on = (() => { try { return localStorage.getItem(KEY) === '1'; } catch { return false; } })();
export const setPreviewMember = (v: boolean) => { on = v; try { localStorage.setItem(KEY, v ? '1' : '0'); } catch {} };
export const getMember = async (): Promise<Member> => ({ signedIn: true, member: on, plan: on ? 'yearly' : null, status: on ? 'active' : null, until: null, owner: false, family: [], open: true });
export const asset = (path: string) => path.replace(/^\//, '');

const packs = new Map<number, Promise<ArrayBuffer>>(), urls = new Map<string, string>();
/** Length of an ID3 label at the front of an MP3, which some hosts add. The recordings are counted from after it. */
function tag(b: ArrayBuffer): number {
  const u = new Uint8Array(b, 0, Math.min(10, b.byteLength));
  if (u[0] !== 0x49 || u[1] !== 0x44 || u[2] !== 0x33) return 0;
  return 10 + ((u[6] << 21) | (u[7] << 14) | (u[8] << 7) | u[9]) + (u[5] & 0x10 ? 10 : 0);
}
/** Recordings are joined into a few larger files. Each one is cut out of its file when it is wanted. */
export async function mediaUrl(id: string): Promise<string> {
  const a = AUDIO[id];
  if (!a || (!on && !isFree(id))) throw new Error('audio');
  if (!urls.has(id)) {
    let p = packs.get(a[0]);
    if (!p) { p = fetch(`audio/part-${a[0]}.mp3`).then((r) => { if (!r.ok) throw new Error('audio'); return r.arrayBuffer(); }); p.catch(() => packs.delete(a[0])); packs.set(a[0], p); }
    const all = await p, from = tag(all) + a[1];
    urls.set(id, URL.createObjectURL(new Blob([all.slice(from, from + a[2])], { type: 'audio/mpeg' })));
  }
  return urls.get(id)!;
}
export async function openFile(id: string, name: string) {
  const r = await fetch(`files/${id}.pdf`);
  if (!r.ok) throw new Error('file');
  await saveFile(new Blob([await r.arrayBuffer()], { type: 'application/pdf' }), name);
}
export class MemberOnly extends Error {}
export async function loadDay(journey: string, day: number) {
  const d = JOURNEY_TEXT[journey]?.[day - 1];
  if (!d) throw new Error('words');
  if (!on && !dayFree(journey, day)) throw new MemberOnly();
  return { ref: d[0], text: d[1], act: d[2] };
}
export async function loadSleep(id: string) {
  if (!on && !sleepFree(id)) throw new MemberOnly();
  return SLEEP_TEXT[id];
}
export const startCheckout = async (_: string): Promise<'paid' | 'closed' | { error: string }> => 'closed';
export const manage = async (_: string): Promise<{ error?: string; url?: string; until?: number }> => ({ error: 'This is a preview.' });
export const saveFamily = async (_: string[]): Promise<{ error?: string; family?: string[] }> => ({ error: 'This is a preview.' });
