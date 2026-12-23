// Every sales form on the site posts here: contact page, pricing page and Buzz's demo request.
import { EMAIL, clean, oneLine, redact, makeRef, limiter, deliver } from './_shared.js';

const TO = process.env.LEADS_EMAIL || 'info@unifiedhive.com';
const KINDS = { contact: 'Contact form', pricing: 'Pricing enquiry', chat: 'Demo request from Buzz' };
const limited = limiter({ windowMs: 10 * 60_000, perIp: 5, total: 60 });

export default async function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store');
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' });
  const b = req.body && typeof req.body === 'object' ? req.body : {};
  if (b.website) return res.status(200).json({ ok: true }); // honeypot: quietly drop bots
  const l = {
    kind: Object.hasOwn(KINDS, b.kind) ? b.kind : 'contact',
    name: oneLine(b.name, 120), email: oneLine(b.email, 254).toLowerCase(), phone: oneLine(b.phone, 40), company: oneLine(b.company, 160),
    region: oneLine(b.region, 60), plan: oneLine(b.plan, 60), message: redact(clean(b.message, 5000)), page: oneLine(b.page, 200),
  };
  const errors = {};
  if (!l.name) errors.name = 'Please enter your name.';
  if (!EMAIL.test(l.email)) errors.email = 'Please enter a valid email address.';
  if (l.kind === 'contact' && !l.message) errors.message = 'Please tell us how we can help.';
  if (Object.keys(errors).length) return res.status(400).json({ error: 'Please check the highlighted fields.', errors });
  if (limited(req)) return res.status(429).json({ error: 'Too many messages from this connection. Please try again in a few minutes, or email info@unifiedhive.com.' });

  const ref = makeRef();
  const label = KINDS[l.kind];
  const extras = [l.phone && `Phone: ${l.phone}`, l.region && `Region: ${l.region}`, l.plan && `Plan: ${l.plan}`].filter(Boolean).join(' | ');
  const ok = await deliver(
    {
      to: TO, replyTo: l.email, subject: `${label}: ${l.name}${l.company ? `, ${l.company}` : ''} (${ref})`, intro: `New enquiry from www.unifiedhive.com (${label})`,
      fields: { Reference: ref, Name: l.name, Email: l.email, Phone: l.phone, Company: l.company, ...(l.region ? { Region: l.region } : {}), ...(l.plan ? { Plan: l.plan } : {}), Message: l.message, Page: l.page },
    },
    { name: l.name, email: l.email, company: l.company, message: `[${label}] ${ref}${extras ? ` | ${extras}` : ''}\n${l.message}` },
  );
  if (!ok) return res.status(502).json({ error: 'We could not send your message just now. Please email info@unifiedhive.com and we will reply from there.' });
  return res.status(200).json({ ok: true, ref });
}
