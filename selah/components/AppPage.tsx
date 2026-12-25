'use client';

import { APP_WHY } from '@/content/app';
import { asset, IS_APP, VIDEO } from '@/lib/platform';
import { GetApp, PhoneArt } from './AppAd';
import Symbol from './Symbol';

const STEPS: [string, string][] = [['Download the file', 'Tap Download for Android. Your phone may say that files like this can be harmful. It says that about every app that comes from outside Google Play.'], ['Allow it once', 'Open the file. If Android asks, let your browser install this app. You can switch that off again afterwards.'], ['Open Selah', 'Choose your voice, set one reminder and sign in to bring your progress with you.']];
export default function AppPage() {
  return (
    <>
      <section className="app-hero">
        <div className="wrap">
          <div><h1>Selah, in your pocket.</h1><p>The Bible, your prayers and five quiet minutes a day. Free for Android.</p><GetApp className="btn btn-sun" /></div>
          <PhoneArt />
        </div>
      </section>
      <div className="wrap body app-page">
        {VIDEO && <section className="app-video"><h2>See it in half a minute</h2><video src={asset(VIDEO)} poster={asset('/app/video.webp')} controls playsInline preload="none" /></section>}
        <section><h2>What you gain</h2><ul className="app-why">{APP_WHY.map((x) => <li key={x.name}><Symbol s={x.symbol} size={96} /><h3>{x.name}</h3><p>{x.line}</p></li>)}</ul></section>
        <section><h2>How to install it</h2><ol className="app-steps">{STEPS.map(([a, b]) => <li key={a}><h3>{a}</h3><p>{b}</p></li>)}</ol><p className="hint">Needs Android 8 or newer. It asks for one permission, to send you reminders.</p></section>
        <section className="ios"><Symbol s="bell" size={96} /><div><h2>On iPhone? Coming soon.</h2><p>We’re working on it. For now, open Selah in Safari, tap the share button and choose Add to Home Screen. It opens like an app and keeps your place.</p></div></section>
        {IS_APP && <p>You already have the app. Share this page with a friend.</p>}
      </div>
    </>
  );
}
