'use client';

import { useEffect, useState } from 'react';
import Basilica from './Basilica';

const MS = 5200;

/**
 * First-visit opening: a sun rises, the two beams of the cross cut through it,
 * a verse circles the edge and the name arrives. Hidden before paint for returning
 * visitors and for anyone with reduced motion turned on (see layout.tsx).
 */
export default function Intro() {
  const [gone, setGone] = useState(false);
  const finish = () => {
    try {
      localStorage.setItem('selah:introSeen', '2');
    } catch {}
    document.body.style.overflow = '';
    setGone(true);
  };
  useEffect(() => {
    if (document.documentElement.dataset.introSeen) return setGone(true);
    document.body.style.overflow = 'hidden';
    const t = setTimeout(finish, MS);
    return () => {
      clearTimeout(t);
      document.body.style.overflow = '';
    };
  }, []);
  if (gone) return null;
  return (
    <div className="intro">
      <div className="intro-in">
        <div className="intro-sun" aria-hidden="true">
          <svg viewBox="0 0 560 560">
            <circle cx="280" cy="280" r="220" fill="#F5C638" />
            <path className="iv" d="M253 55H307L294 248H266ZM266 248H294L311 506H249Z" fill="#FFFFFF" />
            <path className="ih" d="M130 194 280 212 430 194V246L280 228 130 246Z" fill="#FFFFFF" />
          </svg>
          <svg viewBox="0 0 560 560" className="iring">
            <defs><path id="iring" d="M280 280m-244 0a244 244 0 1 1 488 0a244 244 0 1 1 -488 0" /></defs>
            <text fontSize="21" fontWeight="500" fill="#7B1424"><textPath href="#iring" textLength="1520">Thy word is a lamp unto my feet, and a light unto my path. Psalm 119:105 — Thy word is a lamp unto my feet, and a light unto my path. Psalm 119:105 — </textPath></text>
          </svg>
        </div>
        <div className="intro-word"><p>Selah</p><span>Read, pray, rest.</span></div>
      </div>
      <Basilica />
      <button className="intro-skip" type="button" onClick={finish}>Skip</button>
    </div>
  );
}
