const LIMITS = { name: 100, email: 200, message: 5000 };

/** Emails a contact form message to TO_EMAIL through Resend. Needs RESEND_API_KEY and TO_EMAIL. */
export default async function handler(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ error: 'Method not allowed' });
  }

  let body;
  try {
    body = req.body; // Vercel parses JSON here, and throws if it is malformed.
  } catch {
    return res.status(400).json({ error: 'Invalid JSON' });
  }
  if (!body || typeof body !== 'object') return res.status(400).json({ error: 'Missing fields' });

  // People never see this field, so only bots fill it in.
  if (body.website) return res.status(200).json({ ok: true });

  const fields = {};
  for (const [field, limit] of Object.entries(LIMITS)) {
    const value = typeof body[field] === 'string' ? body[field].trim() : '';
    if (!value) return res.status(400).json({ error: `Missing ${field}` });
    if (value.length > limit) return res.status(400).json({ error: `${field} is too long` });
    fields[field] = value;
  }
  if (!/^[^\s@<>,]+@[^\s@<>,]+\.[^\s@<>,]+$/.test(fields.email)) {
    return res.status(400).json({ error: 'Invalid email' });
  }

  const { RESEND_API_KEY, TO_EMAIL } = process.env;
  if (!RESEND_API_KEY || !TO_EMAIL) {
    console.error('Contact form: RESEND_API_KEY or TO_EMAIL is not set');
    return res.status(500).json({ error: 'Server not configured' });
  }

  const name = fields.name.replace(/\s+/g, ' ');
  try {
    const response = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: { Authorization: `Bearer ${RESEND_API_KEY}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        from: 'Portfolio Contact <onboarding@resend.dev>',
        to: [TO_EMAIL],
        reply_to: fields.email,
        subject: `New message from ${name}`,
        text: `From: ${name} <${fields.email}>\n\n${fields.message}`,
      }),
      signal: AbortSignal.timeout(9000),
    });
    if (!response.ok) {
      console.error(`Contact form: Resend returned ${response.status}`);
      return res.status(502).json({ error: 'Email provider failed' });
    }
    return res.status(200).json({ ok: true });
  } catch (error) {
    console.error(`Contact form: ${error.name}`);
    return res.status(502).json({ error: 'Email provider failed' });
  }
}
