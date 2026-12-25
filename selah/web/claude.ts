/** What the page may use when it runs as a Claude artifact. Every one can be missing. */
/* eslint-disable @typescript-eslint/no-explicit-any */
const got = new Map<string, Promise<any>>();
export const use = (name: string): Promise<any> => {
  if (!got.has(name)) got.set(name, Promise.resolve().then(() => (window as any).claude?.use?.(name) ?? null).catch(() => null));
  return got.get(name)!;
};
export const within = <T,>(p: Promise<T>, ms: number): Promise<T | null> => Promise.race([p, new Promise<null>((r) => setTimeout(() => r(null), ms))]);
