/**
 * Transactional e-mail via Resend's HTTP API (https://resend.com).
 * Needs RESEND_API_KEY and EMAIL_FROM (an address on a domain verified in Resend).
 */
export function emailConfigured(): boolean {
  return Boolean(process.env.RESEND_API_KEY && process.env.EMAIL_FROM);
}

const escapeHtml = (s: string) =>
  s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

export async function sendReadingEmail(args: {
  to: string;
  name: string;
  title: string;
  reading: string;
  url: string;
}): Promise<void> {
  const { to, name, title, reading, url } = args;
  const paragraphs = reading
    .split(/\n{2,}/)
    .map((p) => `<p style="margin:0 0 16px;line-height:1.65">${escapeHtml(p).replace(/\n/g, '<br>')}</p>`)
    .join('');

  const html = `<!doctype html><html><body style="margin:0;background:#f1f5f9;font-family:Georgia,serif;color:#1e293b">
<div style="max-width:600px;margin:0 auto;padding:32px 20px">
  <div style="background:#0b1026;color:#fde68a;border-radius:16px 16px 0 0;padding:28px 32px;text-align:center">
    <div style="font-size:13px;letter-spacing:4px">WRÓŻKA HELENA</div>
    <div style="font-size:24px;font-style:italic;margin-top:8px;color:#fff">${escapeHtml(title)}</div>
  </div>
  <div style="background:#fff;border-radius:0 0 16px 16px;padding:32px;font-size:16px">
    ${paragraphs}
    <p style="text-align:center;margin:32px 0 8px">
      <a href="${escapeHtml(url)}" style="background:#0f172a;color:#fff;text-decoration:none;padding:12px 28px;border-radius:999px;font-family:Arial,sans-serif;font-size:14px">Zobacz swoje karty</a>
    </p>
    <p style="font-family:Arial,sans-serif;font-size:11px;color:#94a3b8;text-align:center;margin-top:28px">
      Wróżba ma charakter rozrywkowy i nie zastępuje porady specjalisty.
    </p>
  </div>
</div></body></html>`;

  const res = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: { Authorization: `Bearer ${process.env.RESEND_API_KEY}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({
      from: process.env.EMAIL_FROM,
      to: [to],
      // Customer replies go to a real inbox; EMAIL_FROM can be a send-only address.
      ...(process.env.EMAIL_REPLY_TO ? { reply_to: process.env.EMAIL_REPLY_TO } : {}),
      subject: `${name}, Twoja wróżba jest gotowa ✦`,
      html,
      text: `${reading}\n\nTwoje karty: ${url}`,
    }),
  });
  if (!res.ok) {
    throw new Error(`Resend ${res.status}: ${(await res.text()).slice(0, 300)}`);
  }
}
