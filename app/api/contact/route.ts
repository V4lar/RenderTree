// The contact form posts here. The message is sent by email through Resend (https://resend.com).
// Three settings switch it on, set in the hosting dashboard, never in the code:
//   RESEND_API_KEY   the key from the Resend account
//   CONTACT_TO       the address that receives the messages
//   CONTACT_FROM     optional. The sender, on a domain verified in Resend. Defaults to Resend's test sender.
// Until the first two are set, this route answers 503 and the form writes a WhatsApp message instead.

const limits = { name: 120, company: 160, email: 200, phone: 40, message: 4000 };
const sides = ['Technology', 'Growth', 'Both'];

const clean = (value: unknown, max: number) => (typeof value === 'string' ? value.trim().slice(0, max) : '');

export async function POST(request: Request) {
  const key = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO;
  if (!key || !to) return Response.json({ ok: false, reason: 'not-configured' }, { status: 503 });

  let data: Record<string, unknown>;
  try {
    data = await request.json();
  } catch {
    return Response.json({ ok: false, reason: 'invalid' }, { status: 400 });
  }

  // A field people never see. Only a script fills it in.
  if (clean(data.website, 200)) return Response.json({ ok: true });

  const name = clean(data.name, limits.name);
  const company = clean(data.company, limits.company);
  const email = clean(data.email, limits.email);
  const phone = clean(data.phone, limits.phone);
  const message = clean(data.message, limits.message);
  const side = sides.includes(clean(data.side, 20)) ? clean(data.side, 20) : 'Not chosen';
  const services = Array.isArray(data.services) ? data.services.map((item) => clean(item, 60)).filter(Boolean).slice(0, 12) : [];
  const stage = clean(data.stage, 80);
  const timing = clean(data.timing, 40);

  if (!name || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return Response.json({ ok: false, reason: 'invalid' }, { status: 400 });
  }

  const text = [
    `Name: ${name}`,
    `Company: ${company || 'Not given'}`,
    `Email: ${email}`,
    `Phone: ${phone || 'Not given'}`,
    `Needs: ${side}${services.length ? ` (${services.join(', ')})` : ''}`,
    `Where they are: ${stage || 'Not given'}`,
    `When: ${timing || 'Not given'}`,
    '',
    message || '(No message)',
  ].join('\n');

  try {
    const sent = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: { Authorization: `Bearer ${key}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        from: process.env.CONTACT_FROM || 'RenderTree website <onboarding@resend.dev>',
        to: [to],
        reply_to: email,
        subject: `Website enquiry: ${name}${company ? `, ${company}` : ''}`,
        text,
      }),
    });
    if (!sent.ok) return Response.json({ ok: false, reason: 'send-failed' }, { status: 502 });
  } catch {
    return Response.json({ ok: false, reason: 'send-failed' }, { status: 502 });
  }
  return Response.json({ ok: true });
}
