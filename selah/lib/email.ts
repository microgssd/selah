import 'server-only';

/** Sends the sign-in code through Resend. Without RESEND_API_KEY the code is printed in the server log, which is for testing only. */
export async function sendCodeEmail(email: string, code: string) {
  const key = process.env.RESEND_API_KEY;
  if (!key) {
    if (process.env.VERCEL_ENV === 'production') throw new Error('RESEND_API_KEY is not set, so sign-in codes cannot be sent.');
    console.log(`\n[selah] Sign-in code for ${email}: ${code}\n`);
    return;
  }
  const html = `
  <div style="background:#F6ECD2;padding:40px 16px;font-family:Arial,sans-serif;color:#2B0F14">
    <div style="max-width:460px;margin:0 auto;background:#fff;border-radius:20px;padding:36px;text-align:center">
      <p style="margin:0 0 6px;font-size:30px;font-weight:bold;color:#7B1424">Selah</p>
      <p style="margin:0 0 22px;font-size:16px;color:#5D3F41">Here is your sign-in code. It works for ten minutes.</p>
      <p style="margin:0;font-size:38px;font-weight:bold;letter-spacing:10px;background:#F5C638;color:#6B0F1E;border-radius:14px;padding:18px 0 18px 10px">${code}</p>
      <p style="margin:24px 0 0;font-size:13px;color:#75595A">If you didn’t ask for this, you can ignore this email. Selah will never ask you to send this code to anyone.</p>
    </div>
  </div>`;
  const res = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: { Authorization: `Bearer ${key}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({ from: process.env.EMAIL_FROM ?? 'Selah <signin@example.com>', to: email, subject: `${code} is your Selah code`, html, text: `Your Selah sign-in code is ${code}. It works for ten minutes.\n\nIf you didn't ask for this, you can ignore this email.` }),
  });
  if (!res.ok) throw new Error(`Resend failed (${res.status}): ${await res.text()}`);
}
