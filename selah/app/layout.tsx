import type { Metadata, Viewport } from 'next';
import '@fontsource-variable/sora';
import '@fontsource-variable/source-serif-4';
import Analytics from '@/components/Analytics';
import JoinSheet from '@/components/JoinSheet';
import Player from '@/components/Player';
import ReminderEngine from '@/components/ReminderEngine';
import SeasonTint from '@/components/SeasonTint';
import SignInSheet from '@/components/SignInSheet';
import Sync from '@/components/Sync';
import { SITE } from '@/lib/site';
import './globals.css';

export const metadata: Metadata = {
  metadataBase: new URL(SITE),
  title: { default: 'Selah: read the Bible, pray and keep the Christian year', template: '%s | Selah' },
  description: 'The whole Bible in three translations, daily prayer times and reminders, holy days, illustrated stories, reading plans and a daily quiz.',
  icons: { icon: '/icon.svg' },
  openGraph: { siteName: 'Selah', type: 'website' },
};
export const viewport: Viewport = { themeColor: '#FFFFFF', viewportFit: 'cover' };

// Runs before paint: remembers the theme and text size, and skips the intro for returning visitors.
const boot = `(function(){var d=document.documentElement;try{var l=localStorage;d.dataset.tone=l.getItem('selah:theme')||(matchMedia('(prefers-color-scheme: dark)').matches?'night':'day');if(l.getItem('selah:introSeen')==='2'||matchMedia('(prefers-reduced-motion: reduce)').matches)d.dataset.introSeen='1';var s=JSON.parse(l.getItem('selah:prefs')||'{}');if(s.size)d.style.setProperty('--reader-size',s.size+'px')}catch(e){d.dataset.introSeen='1'}})()`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head><script dangerouslySetInnerHTML={{ __html: boot }} /></head>
      <body>
        {children}
        <SeasonTint />
        <ReminderEngine />
        <Player />
        <JoinSheet />
        <SignInSheet />
        <Sync />
        <Analytics />
      </body>
    </html>
  );
}
