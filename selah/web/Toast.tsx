import { useEffect, useState } from 'react';
/** A short message at the top of the page, sent with the `selah:toast` event. */
export default function Toast() {
  const [m, setM] = useState('');
  useEffect(() => {
    let t: ReturnType<typeof setTimeout>;
    const f = (e: Event) => { setM((e as CustomEvent<string>).detail); clearTimeout(t); t = setTimeout(() => setM(''), 5000); };
    addEventListener('selah:toast', f);
    return () => { clearTimeout(t); removeEventListener('selah:toast', f); };
  }, []);
  return m ? <div className="toast long" role="status">{m}</div> : null;
}
