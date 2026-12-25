'use client';

import { useState } from 'react';
import { isFree } from '@/content/membership';
import { PRINTABLES } from '@/content/printables';
import { askToJoin, useMember } from '@/lib/member';
import { asset, openFile } from '@/lib/platform';
import { LockIcon } from './Player';

export default function PrintList() {
  const me = useMember();
  const [busy, setBusy] = useState(''), [err, setErr] = useState('');
  return (
    <>
      {err && <p className="care" role="alert">{err}</p>}
      <ul className="prints">
        {PRINTABLES.map((p) => {
          const locked = !me.member && !isFree(p.id);
          return (
            <li key={p.id}>
              <img src={asset(`/prints/${p.id}.webp`)} alt="" width={300} height={388} loading="lazy" />
              <h2>{p.name}</h2><p>{p.line}</p>
              <button type="button" className="btn btn-primary" disabled={busy === p.id} onClick={async () => { if (locked) return askToJoin(p.name); setBusy(p.id); setErr(''); try { await openFile(p.id, p.file); } catch { setErr('The file didn’t download. Please try again.'); } setBusy(''); }}>{locked && <LockIcon />}{busy === p.id ? 'Getting it ready' : `Download, ${p.pages} pages`}</button>
            </li>
          );
        })}
      </ul>
      <p className="hint">PDF files for US Letter paper. Print as many as you like for your home, church or class.</p>
    </>
  );
}
