'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { MOODS, spotifyEmbed, spotifySearch, suggestedMood, type Mood } from '@/lib/playlists';

function Player({ mood }: { mood: Mood }) {
  const embed = mood.spotifyUrl ? spotifyEmbed(mood.spotifyUrl) : null;
  if (embed) {
    return (
      <iframe
        title={`${mood.title} on Spotify`}
        src={embed}
        width="100%"
        height="352"
        loading="lazy"
        style={{ border: 0, borderRadius: 14 }}
        allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
      />
    );
  }
  return (
    <a className="btn btn-primary spotify-btn" href={spotifySearch(mood.search)} target="_blank" rel="noopener noreferrer">
      Open in Spotify
    </a>
  );
}

export default function Listen() {
  const [now, setNow] = useState<Mood | null>(null);
  const [open, setOpen] = useState<string | null>(null);

  // Decided in the browser so it follows the listener's own clock.
  useEffect(() => setNow(suggestedMood()), []);

  return (
    <div className="listen wrap">

      {now && (
        <section className="listen-now" aria-labelledby="now-title">
          <div>
            <p className="when">Suggested for right now · {now.when}</p>
            <h2 id="now-title">{now.title}</h2>
            <p>{now.description}</p>
            <p className="listen-verse">
              Read with it: <Link href={now.verse.href}>{now.verse.ref}</Link>
            </p>
          </div>
          <div className="listen-player">
            <Player mood={now} />
          </div>
        </section>
      )}

      <section className="mood-grid" aria-label="All moods">
        {MOODS.filter((m) => m.id !== now?.id).map((m) => (
          <article key={m.id} className="mood">
            <p className="when">{m.when}</p>
            <h3>{m.title}</h3>
            <p>{m.description}</p>
            <p className="listen-verse">
              Read with it: <Link href={m.verse.href}>{m.verse.ref}</Link>
            </p>
            {open === m.id ? (
              <Player mood={m} />
            ) : m.spotifyUrl ? (
              <button type="button" className="btn btn-ghost" onClick={() => setOpen(m.id)}>Play</button>
            ) : (
              <Player mood={m} />
            )}
          </article>
        ))}
      </section>

      <p className="listen-fine">
        Each button opens a search in Spotify, on the web or in its app. Full songs need a Spotify account.
      </p>
    </div>
  );
}
