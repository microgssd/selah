'use client';

import { useState } from 'react';
import { saveFile } from '@/lib/platform';

/** Draws a verse as a square picture in the Selah style, ready to share or save. */
export async function verseImage(text: string, label: string): Promise<Blob> {
  await Promise.all([document.fonts.load('600 60px "Sora Variable"'), document.fonts.load('400 60px "Source Serif 4 Variable"')]).catch(() => {});
  const S = 1080, c = document.createElement('canvas');
  c.width = c.height = S;
  const g = c.getContext('2d')!;
  g.fillStyle = '#7B1424'; g.fillRect(0, 0, S, S);
  g.fillStyle = '#F5C638'; g.beginPath(); g.arc(S / 2, 1130, 560, 0, 7); g.fill();
  // the mark, small, at the top
  g.save(); g.translate(S / 2 - 48, 74); g.scale(96 / 440, 96 / 440); g.translate(-60, -60);
  g.fillStyle = '#F5C638'; g.fill(new Path2D('M60 280a220 220 0 1 0 440 0a220 220 0 1 0 -440 0'));
  g.fillStyle = '#7B1424'; g.fill(new Path2D('M253 55H307L294 248H266ZM266 248H294L311 506H249ZM130 194 280 212 430 194V246L280 228 130 246Z')); g.restore();
  let size = 66, lines: string[] = [];
  for (; size > 26; size -= 2) {
    g.font = `400 ${size}px "Source Serif 4 Variable", Georgia, serif`;
    lines = [];
    let line = '';
    for (const w of text.split(' ')) { const t = line ? `${line} ${w}` : w; if (g.measureText(t).width > 860 && line) { lines.push(line); line = w; } else line = t; }
    lines.push(line);
    if (lines.length * size * 1.34 <= 380) break;
  }
  const lh = size * 1.34;
  g.textAlign = 'center'; g.fillStyle = '#FFF4D6';
  let y = 380 - (lines.length * lh) / 2 + size;
  lines.forEach((l) => { g.fillText(l, S / 2, y); y += lh; });
  g.fillStyle = '#7B1424'; g.font = '600 46px "Sora Variable", sans-serif'; g.fillText(label, S / 2, 760);
  g.font = '500 28px "Sora Variable", sans-serif'; g.fillText('Selah', S / 2, 1000);
  return new Promise((ok, no) => c.toBlob((b) => (b ? ok(b) : no(new Error('image'))), 'image/png'));
}
export default function VerseImageButton({ text, label, className = 'btn btn-ghost', children = 'Make a picture' }: { text: string; label: string; className?: string; children?: React.ReactNode }) {
  const [busy, setBusy] = useState(false);
  const go = async () => {
    setBusy(true);
    try {
      const b = await verseImage(text, label);
      await saveFile(b, `Selah ${label.replace(/[:–]/g, '-')}.png`);
    } catch {}
    setBusy(false);
  };
  return <button type="button" className={className} disabled={busy} onClick={go}>{busy ? 'Drawing…' : children}</button>;
}
