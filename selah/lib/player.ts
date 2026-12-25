'use client';

/** One audio player for the whole site. It keeps playing while people move between pages. */
import { useSyncExternalStore } from 'react';
import CLIPS from '@/content/clips.json';
import { toVoice, type VoiceId } from '@/content/voices';
import { askToJoin, canHear } from './member';
import { mediaUrl } from './platform';

export type Track = { id: string; title: string; href: string; clips: string[]; bed?: Bed; night?: boolean };
export type Bed = 'none' | 'pad' | 'rain' | 'sea';
type State = { track: Track | null; i: number; playing: boolean; loading: boolean; at: number; rate: number; bed: Bed; voice: VoiceId; sleepAt: number | null; error: string; done: string };

const LEN = CLIPS as unknown as Record<VoiceId, Record<string, number>>;
export const has = (id: string) => id in LEN.anna;
export const seconds = (clips: string[], v: VoiceId = st.voice) => clips.reduce((a, c) => a + (LEN[v][c] ?? 0), 0);
export const clockOf = (s: number) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`;
export const minutes = (s: number) => (s < 60 ? `${Math.round(s)} sec` : `${Math.round(s / 60)} min`);

let st: State = { track: null, i: 0, playing: false, loading: false, at: 0, rate: 1, bed: 'none', voice: 'anna', sleepAt: null, error: '', done: '' };
const subs = new Set<() => void>();
const set = (p: Partial<State>) => { st = { ...st, ...p }; subs.forEach((f) => f()); };
const first = st;
export const usePlayer = () => useSyncExternalStore((f) => { subs.add(f); return () => { subs.delete(f); }; }, () => st, () => first);

let el: HTMLAudioElement | null = null, turn = 0;
const QUIET = 'data:audio/wav;base64,UklGRiQAAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQAAAAA=';
const before = () => seconds(st.track?.clips.slice(0, st.i) ?? []);

function audio() {
  if (el) return el;
  el = new Audio();
  el.preload = 'auto';
  el.addEventListener('timeupdate', () => {
    if (!st.track || st.loading) return;
    set({ at: before() + el!.currentTime });
    if (st.sleepAt && Date.now() > st.sleepAt) { set({ sleepAt: null }); stop(); }
  });
  el.addEventListener('ended', () => { if (st.track && !st.loading) load(st.i + 1, 0, true); });
  el.addEventListener('pause', () => { if (!st.loading && !el!.ended) { set({ playing: false }); bedVolume(0); } });
  el.addEventListener('play', () => { if (!st.loading) { set({ playing: true }); bedVolume(1); } });
  return el;
}
async function load(i: number, from: number, play: boolean) {
  const t = st.track, a = audio(), mine = ++turn;
  if (!t) return;
  if (i >= t.clips.length) {
    set({ playing: false, i: 0, at: 0, done: t.id });
    if (t.night) return; // at night the rain keeps going until the timer or Stop
    return void bedVolume(0);
  }
  set({ i, loading: true, error: '', at: seconds(t.clips.slice(0, i)) + from });
  try {
    const url = await mediaUrl(t.clips[i], st.voice);
    if (mine !== turn) return;
    a.src = url;
    a.playbackRate = st.rate;
    if (from) await new Promise<void>((ok, no) => { a.addEventListener('loadedmetadata', () => { a.currentTime = from; ok(); }, { once: true }); a.addEventListener('error', () => no(new Error('audio')), { once: true }); });
    if (play) await a.play();
    a.playbackRate = st.rate;
    if (mine === turn) { set({ loading: false, playing: play }); if (play) bedVolume(1); }
  } catch (e) {
    if (mine !== turn) return;
    set({ loading: false, playing: false, error: (e as Error)?.name === 'NotAllowedError' ? 'Press play to begin.' : 'This recording didn’t load. Check your connection and try again.' });
  }
}
export function play(t: Track) {
  const locked = t.clips.find((c) => !canHear(c));
  if (locked) return askToJoin(t.title);
  const a = audio();
  if (st.track?.id === t.id && !st.error) { toggle(); return; }
  turn++;
  a.src = QUIET; // phones only allow sound that starts inside the tap itself
  st.loading = true;
  a.play().catch(() => {});
  set({ track: t, i: 0, at: 0, done: '', loading: true, bed: t.bed ?? st.bed });
  bed(t.bed ?? st.bed);
  load(0, 0, true);
  if ('mediaSession' in navigator) {
    try {
      navigator.mediaSession.metadata = new MediaMetadata({ title: t.title, artist: 'Selah' });
      navigator.mediaSession.setActionHandler('play', toggle);
      navigator.mediaSession.setActionHandler('pause', toggle);
      navigator.mediaSession.setActionHandler('seekbackward', () => jump(-15));
      navigator.mediaSession.setActionHandler('seekforward', () => jump(15));
    } catch {}
  }
}
export function toggle() {
  const a = audio();
  if (!st.track) return;
  if (st.playing) a.pause();
  else if (st.done === st.track.id || st.error || !a.src || a.src === QUIET) { set({ done: '' }); load(st.i, 0, true); } else a.play().catch(() => set({ error: 'Press play to begin.' }));
}
export function seek(to: number) {
  const t = st.track;
  if (!t) return;
  let i = 0, left = Math.max(0, Math.min(to, seconds(t.clips) - 0.5));
  while (i < t.clips.length - 1 && left >= (LEN[st.voice][t.clips[i]] ?? 0)) { left -= LEN[st.voice][t.clips[i]] ?? 0; i++; }
  if (i === st.i && !st.loading) { audio().currentTime = left; set({ at: to }); } else load(i, left, st.playing);
}
export const jump = (s: number) => seek(st.at + s);
/** Changes the voice. Anything playing goes on from the same place in the words. */
export function applyVoice(v: unknown) {
  const next = toVoice(v), t = st.track;
  if (next === st.voice) return;
  const part = t ? Math.min(1, st.at / Math.max(1, seconds(t.clips))) : 0, was = st.playing || st.loading;
  set({ voice: next });
  if (!t) return;
  let i = 0, left = part * seconds(t.clips);
  while (i < t.clips.length - 1 && left >= (LEN[next][t.clips[i]] ?? 0)) { left -= LEN[next][t.clips[i]] ?? 0; i++; }
  load(i, Math.max(0, left - 1), was);
}
export function setRate(rate: number) { set({ rate }); if (el) el.playbackRate = rate; }
export function setSleep(min: number) { set({ sleepAt: min ? Date.now() + min * 60_000 : null }); }
export function stop() { turn++; el?.pause(); set({ track: null, playing: false, loading: false, at: 0, i: 0, sleepAt: null, error: '', done: '' }); bed('none'); }

/* ---- Background sound, made in the browser: no files, no licences ---- */
let ctx: AudioContext | null = null, out: GainNode | null = null, kill: (() => void) | null = null, timer: ReturnType<typeof setInterval> | null = null;
function bedVolume(v: number) { if (ctx && out) out.gain.setTargetAtTime(v, ctx.currentTime, 0.8); }
export function chooseBed(b: Bed) { set({ bed: b }); bed(b); if (st.playing || st.track?.night) bedVolume(1); }
function bed(b: Bed) {
  kill?.(); kill = null;
  if (timer) clearInterval(timer);
  if (b === 'none') return;
  try {
    ctx ??= new AudioContext();
    ctx.resume();
    if (!out) { out = ctx.createGain(); out.gain.value = 0; out.connect(ctx.destination); }
    const c = ctx, g = c.createGain(), stops: { stop(): void }[] = [];
    g.gain.value = 0; g.connect(out);
    const lfo = (rate: number, depth: number, to: AudioParam) => { const o = c.createOscillator(), k = c.createGain(); o.frequency.value = rate; k.gain.value = depth; o.connect(k).connect(to); o.start(); stops.push(o); };
    if (b === 'pad') {
      // An open fifth and a slow, breathing chord
      const f = c.createBiquadFilter(); f.type = 'lowpass'; f.frequency.value = 520; lfo(0.05, 180, f.frequency); f.connect(g);
      [110, 164.81, 220, 277.18, 329.63].forEach((hz, i) => [-3, 3].forEach((cents) => { const o = c.createOscillator(), k = c.createGain(); o.type = i < 2 ? 'sine' : 'triangle'; o.frequency.value = hz; o.detune.value = cents; k.gain.value = 0.022 / (1 + i * 0.35); lfo(0.03 + i * 0.013, 0.008, k.gain); o.connect(k).connect(f); o.start(); stops.push(o); }));
    } else {
      const len = c.sampleRate * 6, buf = c.createBuffer(2, len, c.sampleRate);
      for (let ch = 0; ch < 2; ch++) { const d = buf.getChannelData(ch); let low = 0; for (let i = 0; i < len; i++) { const w = Math.random() * 2 - 1; low = (low + 0.02 * w) / 1.02; d[i] = b === 'sea' ? low * 3.2 : w * 0.28 + low * 1.4; } for (let i = 0; i < 4000; i++) { const k = i / 4000; d[i] = d[i] * k + d[len - 4000 + i] * (1 - k); } }
      const s = c.createBufferSource(), f = c.createBiquadFilter(), k = c.createGain();
      s.buffer = buf; s.loop = true; s.loopEnd = (len - 4000) / c.sampleRate; f.type = 'lowpass'; f.frequency.value = b === 'sea' ? 620 : 3400; k.gain.value = b === 'sea' ? 0.32 : 0.075;
      if (b === 'sea') { lfo(0.09, 0.2, k.gain); lfo(0.09, 260, f.frequency); }
      s.connect(f).connect(k).connect(g); s.start(); stops.push(s);
    }
    g.gain.setTargetAtTime(1, c.currentTime, 1.2);
    kill = () => { g.gain.setTargetAtTime(0, c.currentTime, 0.4); setTimeout(() => { stops.forEach((x) => { try { x.stop(); } catch {} }); g.disconnect(); }, 2000); };
    // The sleep timer must work even after the voice has finished.
    timer = setInterval(() => { if (st.sleepAt && Date.now() > st.sleepAt) stop(); }, 2000);
  } catch {}
}
