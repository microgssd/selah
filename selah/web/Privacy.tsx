import PageHead from '@/components/PageHead';
import Shell from '@/components/Shell';

export default function Page() {
  return (
    <Shell>
      <PageHead title="Privacy" lede="Your prayers are between you and God. Here is exactly what Selah keeps." symbol="key" />
      <div className="wrap body narrow prose">
        <h2>What is saved, and where</h2>
        <p>Your highlights, notes, plans, habits, quiz scores, prayer list and reminder times are saved in this browser. If you are signed in to Claude, a private copy is also kept with this page so you can see them on your other devices. The person who runs Selah cannot read it through this page.</p>
        <h2>Selah AI</h2>
        <p>Questions you ask Selah AI are answered by Claude, using your own Claude account. Selah does not keep the conversation.</p>
        <h2>Music and voice</h2>
        <p>Music opens in Spotify, under Spotify’s own privacy policy. Reading aloud uses a Claude voice where it is offered, or your device’s voice.</p>
        <h2>Advertising</h2>
        <p>Selah carries no advertising from other companies and does not sell your information.</p>
        <h2>Deleting your data</h2>
        <p>Remove any note, prayer or highlight in the place where you made it. Clearing this site’s data in your browser removes the copy on this device.</p>
      </div>
    </Shell>
  );
}
