'use client';

import { canHear, useMember } from '@/lib/member';
import { has, type Track } from '@/lib/player';
import { Play } from './Player';
import Speak from './Speak';

/** The recorded voice where there is one. The device's own voice stays free for everyone. */
export default function Hear({ track, parts, label, className = 'btn btn-primary', plain = 'btn btn-ghost' }: { track: Track; parts: string[]; label: string; className?: string; plain?: string }) {
  const me = useMember();
  if (!track.clips.every(has)) return <Speak parts={parts} label={label} className={plain} />;
  return <><Play track={track} label={label} className={className} />{me.ready && !track.clips.every(canHear) && <Speak parts={parts} label="Use my device’s voice" className={plain} />}</>;
}
