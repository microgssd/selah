/* eslint-disable @typescript-eslint/no-explicit-any */
/** Passage and search requests made from the browser. */
export async function loadPassage(ref: string, t: string): Promise<any> {
  const r = await fetch(`/api/passage?ref=${encodeURIComponent(ref)}&t=${t}`);
  if (!r.ok) throw new Error('passage');
  return r.json();
}
export async function loadSearch(q: string, t: string, signal?: AbortSignal): Promise<any> {
  return (await fetch(`/api/search?q=${encodeURIComponent(q)}&t=${t}`, { signal })).json();
}
