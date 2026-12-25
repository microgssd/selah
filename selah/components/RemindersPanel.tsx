'use client';

import { useEffect, useState } from 'react';
import { today } from '@/lib/church-year';
import { canNotify, saveFile, shareUrl } from '@/lib/platform';
import { buildIcs, REMINDERS, useReminders } from '@/lib/reminders';
import { setItem } from '@/lib/store';
import { chime } from './ReminderEngine';

export default function RemindersPanel() {
  const [on, ready] = useReminders();
  const [perm, setPerm] = useState<string>('');
  useEffect(() => { setPerm(canNotify() ? Notification.permission : 'none'); }, []);
  const count = Object.values(on).filter((r) => r.on).length;

  const download = () => saveFile(new Blob([buildIcs(on, today(), shareUrl)], { type: 'text/calendar' }), 'Selah reminders.ics').catch(() => {});

  return (
    <div className="split">
      <section>
        <h2>1. Choose what and when</h2>
        <ul className="rems" aria-busy={!ready}>
          {REMINDERS.map((d) => {
            const r = on[d.id];
            const save = (v: Partial<typeof r>) => setItem(`rem:${d.id}`, { on: r.on, at: r.at, ...v });
            return (
              <li key={d.id}>
                <label className="switch"><input type="checkbox" checked={r.on} onChange={(e) => save({ on: e.target.checked })} /><i aria-hidden="true" /><span><b>{d.name}</b><small>{d.line}</small></span></label>
                <label className="time"><span className="sr-only">Time for {d.name}</span><input type="time" value={r.at} onChange={(e) => e.target.value && save({ at: e.target.value })} /></label>
              </li>
            );
          })}
        </ul>
      </section>
      <section>
        <h2>2. Choose how</h2>
        <div className="way">
          <h3>Your phone or computer calendar</h3>
          <p>The most reliable way. Your calendar will remind you even when Selah is closed. If you change your times later, add the file again.</p>
          <button type="button" className="btn btn-primary" disabled={!count} onClick={download}>{count ? `Add ${count} to my calendar` : 'Turn on a reminder first'}</button>
        </div>
        <div className="way">
          <h3>In this browser</h3>
          <p>A soft bell and a message while Selah is open in a tab.</p>
          <div className="row">
            {perm === 'default' && <button type="button" className="btn btn-ghost" onClick={() => Notification.requestPermission().then(setPerm)}>Allow notifications</button>}
            <button type="button" className="btn btn-ghost" onClick={chime}>Hear the bell</button>
          </div>
          {perm === 'granted' && <p className="hint">Notifications are on for this browser.</p>}
          {perm === 'denied' && <p className="hint">Notifications are blocked. You can allow them for this site in your browser settings. The bell still works while the page is open.</p>}
        </div>
      </section>
    </div>
  );
}
