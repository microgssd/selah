'use client';

import { useEffect } from 'react';
import { seasonOf } from '@/lib/church-year';
import { useToday } from './CalendarView';

const TINT: Record<string, string> = { violet: '#7A4FB0', white: '#F5C638', green: '#4F9A62', red: '#C8102E', rose: '#E88FA0', black: '#2B0F14' };

/** Lets one line of color across the site follow the church year. */
export default function SeasonTint() {
  const t = useToday();
  useEffect(() => { if (t !== null) document.documentElement.style.setProperty('--season', TINT[seasonOf(t).colour]); }, [t]);
  return null;
}
