import { useEffect } from 'react';
import { refreshMember } from '@/lib/member';
import { setPreviewMember } from '@/lib/platform';
/** The switch beside the drawn phone: free visitor or member. */
export default function Bridge() {
  useEffect(() => {
    const f = (e: Event) => { setPreviewMember(!!(e as CustomEvent).detail); refreshMember(); };
    addEventListener('selah:preview', f);
    return () => removeEventListener('selah:preview', f);
  }, []);
  return null;
}
