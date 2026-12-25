/** Stand-ins for next/link and next/navigation. Each page lives at a plain hash such as #stories--nativity. */
import { useSyncExternalStore } from 'react';

const listeners = new Set<() => void>();
let extra: Record<string, string> = {}; // free text that must not go in the address (a typed question)

export function toHash(href: string) {
  const [path, q] = href.split('?');
  const base = path.replace(/^\/|\/$/g, '').split('/').join('--') || 'home';
  const p = [...new URLSearchParams(q ?? '')].filter(([k]) => k === 't' || k === 'v');
  return '#' + base + (p.length ? '---' + p.map(([k, v]) => `${k}-${v}`).join('--') : '');
}
export function fromHash(h: string) {
  const [base, q] = h.replace(/^#/, '').split('---');
  const params = new URLSearchParams();
  for (const x of (q ?? '').split('--')) if (x) params.set(x[0], x.slice(2));
  return { path: !base || base === 'home' ? '/' : '/' + base.split('--').join('/'), params };
}
let current = fromHash(location.hash);
let known: (path: string) => boolean = () => true;
export const setKnown = (f: typeof known) => { known = f; if (!known(current.path)) current = fromHash(''); };
addEventListener('hashchange', () => {
  const n = fromHash(location.hash);
  if (!known(n.path)) return; // a hash the host uses for itself
  current = n;
  listeners.forEach((f) => f());
});
export function go(href: string, replace = false) {
  const q = new URLSearchParams(href.split('?')[1] ?? '');
  extra = q.get('q') ? { q: q.get('q')! } : {};
  const h = toHash(href);
  if (h === location.hash || (h === '#home' && !location.hash)) { scrollTo({ top: 0 }); listeners.forEach((f) => f()); return; }
  if (replace) location.replace(h); else location.hash = h;
}
export const here = () => { const p = current.params.toString(); return current.path + (p ? '?' + p : ''); };
export const takeQuery = (k: string) => { const v = extra[k] ?? null; delete extra[k]; return v; };
const sub = (f: () => void) => { listeners.add(f); return () => { listeners.delete(f); }; };
export const useHere = () => useSyncExternalStore(sub, here);

/* next/navigation */
export const usePathname = () => useHere().split('?')[0];
const router = { push: (h: string) => go(h), replace: (h: string) => go(h, true), refresh() {}, back: () => history.back(), prefetch() {} };
export const useRouter = () => router;
export class NotFound extends Error {}
export class Redirect extends Error { constructor(public to: string) { super(to); } }
export const notFound = (): never => { throw new NotFound('not found'); };
export const redirect = (to: string): never => { throw new Redirect(to); };

/* next/link */
type P = React.AnchorHTMLAttributes<HTMLAnchorElement> & { href: string };
export default function Link({ href, onClick, ...p }: P) {
  if (!href.startsWith('/')) return <a href={href} onClick={onClick} {...p} />;
  return (
    <a href={toHash(href)} data-route="" {...p} onClick={(e) => {
      onClick?.(e);
      if (e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey || e.button) return;
      e.preventDefault();
      go(href);
    }} />
  );
}
// Plain <a href="/…"> and in-page #anchors.
document.addEventListener('click', (e) => {
  const a = (e.target as Element)?.closest?.('a[href]');
  const h = a?.getAttribute('href');
  if (!a || !h || a.hasAttribute('data-route') || e.defaultPrevented) return;
  if (h.startsWith('/')) { e.preventDefault(); go(h); }
  else if (h.startsWith('#')) { e.preventDefault(); const el = document.getElementById(h.slice(1)); el?.scrollIntoView({ behavior: 'smooth' }); el?.setAttribute('tabindex', '-1'); el?.focus({ preventScroll: true }); }
});
