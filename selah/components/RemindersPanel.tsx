'use client';

import { useEffect, useState } from 'react';
import { today } from '@/lib/church-year';
import { canNotify, phone, saveFile, shareUrl } from '@/lib/platform';
import { buildIcs, REMINDERS, useReminders } from '@/lib/reminders';
import { setItem } from '@/lib/store';
import { chime } from './ReminderEngine';

export default function RemindersPanel() {
  const [on, ready] = useReminders();
  const [perm, setPerm] = useState<string>('');
  useEffect(() => { setPerm(canNotify() ? Notification.permission : 'none'); }, []);
  const count = Object.values(on).filter((r) => r.on).length;

  const [ok, setOk] = useState(true);
  useEffect(() => { if (!phone) return; const f = () => setOk(phone!.allowed()); f(); window.addEventListener('focus', f); window.addEventListener('selah:perm', f); return () => { window.removeEventListener('focus', f); window.removeEventListener('selah:perm', f); }; }, []);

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
        <h2>{phone ? '2. Let us reach you' : '2. Choose how'}</h2>
        {phone && (
          <div className="way">
            <h3>On this phone</h3>
            <p>{ok ? 'Reminders are allowed. They arrive at the times you chose, even when Selah is closed.' : 'Allow notifications, and Selah will nudge you at the times you chose, even when it is closed.'}</p>
            {!ok && <button type="button" className="btn btn-primary" onClick={() => { phone!.ask(); setTimeout(() => setOk(phone!.allowed()), 400); }}>Allow reminders</button>}
          </div>
        )}
        <div className="way">
          <h3>{phone ? 'In your calendar too' : 'Your phone or computer calendar'}</h3>
          <p>{!phone && "The most reliable way. "} Your calendar will remind you even when Selah is closed. If you change your times later, add the file again.</p>
          <button type="button" className="btn btn-primary" disabled={!count} onClick={download}>{count ? `Add ${count} to my calendar` : 'Turn on a reminder first'}</button>
        </div>
        {!phone && <div className="way">
          <h3>In this browser</h3>
          <p>A soft bell and a message while Selah is open in a tab.</p>
          <div className="row">
            {perm === 'default' && <button type="button" className="btn btn-ghost" onClick={() => Notification.requestPermission().then(setPerm)}>Allow notifications</button>}
            <button type="button" className="btn btn-ghost" onClick={chime}>Hear the bell</button>
          </div>
          {perm === 'granted' && <p className="hint">Notifications are on for this browser.</p>}
          {perm === 'denied' && <p className="hint">Notifications are blocked. You can allow them for this site in your browser settings. The bell still works while the page is open.</p>}
        </div>}
      </section>
    </div>
  );
}
