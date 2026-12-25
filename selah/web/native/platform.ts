/** The Android app. Pages, Bible and free recordings are inside it; everything else comes from the live site at the same address. */
import type { VoiceId } from '@/content/voices';
import type { Offline, Phone } from 'real:platform';
import { FREE_AUDIO } from '../free-audio';

export * from 'real:platform';
type Native = { open(url: string): void; save(name: string, mime: string, data: string): void; schedule(json: string): void; askNotify(): void; canNotify(): boolean };
export const native = (window as unknown as { SelahNative?: Native }).SelahNative;
export const IS_APP = true;
export const canNotify = () => false; // the phone delivers reminders; see `phone`
export { query, here } from '../nav-query';
import { toHash } from '../nav';
declare const SITE_URL: string;
export const shareUrl = (path: string) => (SITE_URL ? SITE_URL + path : 'https://localhost/' + toHash(path));
export const AI_READY = !!SITE_URL;
export const VIDEO = '';
export const asset = (path: string) => path.replace(/^\//, '');
export const openOut = (url: string) => native?.open(url);
export const getApp = () => {};
export async function saveFile(blob: Blob, name: string) {
  const u = await new Promise<string>((ok, no) => { const r = new FileReader(); r.onload = () => ok(String(r.result)); r.onerror = () => no(r.error); r.readAsDataURL(blob); });
  native?.save(name, blob.type || 'application/octet-stream', u.slice(u.indexOf(',') + 1));
}
export async function openFile(id: string, name: string) {
  const local = await fetch(`media/${id}.pdf`).catch(() => null), r = local?.ok ? local : await fetch(`/api/media/${id}`);
  if (!r.ok) throw new Error('file');
  await saveFile(new Blob([await r.arrayBuffer()], { type: 'application/pdf' }), name);
}

/* Recordings: inside the app, then saved on the phone, then from the site (and kept for next time). */
const STORE = 'selah-audio', key = (id: string, v: VoiceId) => `/api/media/${id}?v=${v}`, urls = new Map<string, string>();
async function get(id: string, v: VoiceId): Promise<Blob> {
  if (FREE_AUDIO.has(id)) { const r = await fetch(`media/${v}/${id}.mp3`); if (r.ok) return r.blob(); }
  const box = await caches.open(STORE).catch(() => null), hit = await box?.match(key(id, v));
  if (hit) return hit.blob();
  const r = await fetch(key(id, v));
  if (!r.ok) throw new Error('audio');
  await box?.put(key(id, v), r.clone()).catch(() => {});
  return r.blob();
}
export async function mediaUrl(id: string, v: VoiceId) {
  const k = `${v}/${id}`;
  if (!urls.has(k)) urls.set(k, URL.createObjectURL(new Blob([await get(id, v)], { type: 'audio/mpeg' })));
  return urls.get(k)!;
}
export const offline: Offline = {
  async saved(v) {
    const box = await caches.open(STORE).catch(() => null), out = new Set(FREE_AUDIO);
    for (const r of (await box?.keys()) ?? []) { const m = /\/api\/media\/([a-z0-9-]+)\?v=(\w+)$/.exec(r.url); if (m && m[2] === v) out.add(m[1]); }
    return out;
  },
  async save(ids, v, step) { for (let i = 0; i < ids.length; i++) { await get(ids[i], v); step(i + 1); } },
  async clear() { await caches.delete(STORE); },
};
export const phone: Phone = { allowed: () => native?.canNotify() ?? false, ask: () => native?.askNotify() };
