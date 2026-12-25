/** There is no separate sign-in here: Sync.tsx saves privately for whoever is signed in to Claude. */
type Session = { data: { user: { id: string; name: string; email: string; image?: string | null } } | null; isPending: boolean };
export const ACCOUNTS = false;
export const useSession = (): Session => ({ data: null, isPending: false });
export const signOut = async () => {};
export function openSignIn(_reason?: string) {}
export function promptOneTap() {}
