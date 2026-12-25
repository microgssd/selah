import type { Metadata } from 'next';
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
        <p>Questions you ask Selah AI are sent to Anthropic, the company that makes the AI model, to write an answer. We count how many questions you ask each day. We do not save the conversation on our servers.</p>
        <h2>Selah Plus</h2>
        <p>If you join, our payment partner handles your card and your billing details. We keep only your plan, when it renews, and, on a family plan, the email addresses you share it with.</p>
        <h2>Music and voice</h2>
        <p>Spotify players and links are run by Spotify under its own privacy policy. The read-aloud voice is provided by your browser or device, and some browsers create it online.</p>
        <h2>Advertising</h2>
        <p>Selah has no advertising and does not sell your information.</p>
        <h2>Deleting your data</h2>
        <p>Contact the site owner to delete your account and everything saved in it.</p>
      </div>
    </Shell>
  );
}
