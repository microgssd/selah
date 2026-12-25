import 'server-only';

/**
 * Sends the sign-in link through Resend's HTTP API (no SDK needed).
 * Without RESEND_API_KEY (local development) the link is printed to the server console instead.
 */
export async function sendMagicLinkEmail(email: string, url: string) {
  const key = process.env.RESEND_API_KEY;
  const from = process.env.EMAIL_FROM ?? 'Selah <signin@example.com>';

  if (!key) {
    console.log(`\n[selah] Sign-in link for ${email}:\n${url}\n`);
    return;
  }

  const html = `
  <div style="background:#F7F3EA;padding:40px 16px;font-family:Georgia,serif;color:#1F1A17">
    <div style="max-width:480px;margin:0 auto;background:#fff;border:1px solid #E3DACA;border-radius:16px;padding:36px;text-align:center">
      <p style="margin:0 0 8px;font-size:30px;font-weight:bold">Selah</p>
      <p style="margin:0 0 28px;font-family:Arial,sans-serif;font-size:15px;color:#5B5148">Tap the button to sign in. The link works once and expires in 15 minutes.</p>
      <a href="${url}" style="display:inline-block;background:#7A1F2B;color:#fff;text-decoration:none;font-family:Arial,sans-serif;font-weight:bold;padding:14px 28px;border-radius:999px">Sign in to Selah</a>
      <p style="margin:28px 0 0;font-family:Arial,sans-serif;font-size:12px;color:#8A7F75">If you didn't ask for this, you can ignore this email.</p>
    </div>
  </div>`;

  const res = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: { Authorization: `Bearer ${key}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({
      from,
      to: email,
      subject: 'Your Selah sign-in link',
      html,
      text: `Sign in to Selah: ${url}\n\nThe link works once and expires in 15 minutes.`,
    }),
  });
  if (!res.ok) throw new Error(`Resend failed (${res.status}): ${await res.text()}`);
}
