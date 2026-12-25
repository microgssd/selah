import type { Metadata } from 'next';
import { AnalyticsChoice, HAS_ANALYTICS } from '@/components/Analytics';
import PageHead from '@/components/PageHead';
import Shell from '@/components/Shell';

export const metadata: Metadata = { title: 'Privacy', description: 'What Selah saves, where it is kept and how to delete it.' };

export default function Page() {
  return (
    <Shell>
      <PageHead title="Privacy" lede="Your prayers are between you and God. Here is exactly what Selah keeps." symbol="key" />
      <div className="wrap body narrow prose">
        <h2>Without an account</h2>
        <p>Your highlights, notes, plans, habits, daily answers, quiz scores, prayer list and reminder times are saved in this browser, on this device. They are not sent to us. Clearing your browser data deletes them.</p>
        <h2>With an account</h2>
        <p>If you sign in, we store your name, email address and, with Google, your profile picture. The things listed above are also saved to your account so you can see them on your other devices. That includes the text of your prayer list and notes, so please do not write anything there that must stay secret.</p>
        <h2>Selah AI</h2>
        <p>Questions you ask Selah AI are sent to Anthropic, the company that makes the AI model, to write an answer. We count how many questions you ask each day. We do not keep the conversation on our servers, unless you are a member and signed in. Then your chats are saved to your account so you can open them again, and you can delete each one.</p>
        <h2>Selah Plus</h2>
        <p>If you join, our payment partner handles your card and your billing details. We keep only your plan, when it renews, and, on a family plan, the email addresses you share it with.</p>
        <h2>Music and voice</h2>
        <p>Spotify players and links are run by Spotify under its own privacy policy. The read-aloud voice is provided by your browser or device, and some browsers create it online.</p>
        {HAS_ANALYTICS && (
          <>
            <h2>Counting visits</h2>
            <p>We use Google Analytics to see how many people visit, which pages they open, roughly where they are and what kind of device they use. Google places cookies in your browser to do this and processes the information for us. Its advertising features are switched off. We never send Google your name, your email address, your prayers, your notes or what you ask Selah AI.</p>
            <p>In Europe and the UK we ask you first. If your browser sends a Global Privacy Control signal, we don’t count you unless you allow it here. The Android app does not use Google Analytics.</p>
            <AnalyticsChoice />
          </>
        )}
        <h2>Advertising</h2>
        <p>Selah carries no advertising from other companies and does not sell your information. We do tell you about our own app.</p>
        <h2>The Android app</h2>
        <p>The app keeps the same things on your phone that the website keeps in your browser. Reminders are set on the phone itself. Recordings you save are stored on the phone. It asks for no access to your contacts, location, camera or microphone.</p>
        <h2>Giving</h2>
        <p>Gifts are handled by PayPal under its own privacy policy. We never see your card.</p>
        <h2>Deleting your data</h2>
        <p>Sign in, open <a href="/account">your account</a> and choose Delete my account. Your account and everything saved in it are removed straight away. If you are a member, cancel first so you are not charged again.</p>
      </div>
    </Shell>
  );
}
