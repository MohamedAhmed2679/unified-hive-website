// Hive Brief newsletter sign-up: emails the address to the Unified Hive inbox and saves a copy in the database.
import { EMAIL, limiter, deliver } from './_shared.js';

const TO = process.env.NEWSLETTER_EMAIL || process.env.SUPPORT_EMAIL || 'info@unifiedhive.com';
const TOPICS = ['Security', 'Devices', 'Copilot', 'Automation', 'Product updates'];
const limited = limiter({ windowMs: 10 * 60_000, perIp: 5, total: 60 });

export default async function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store');
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' });
  const b = req.body && typeof req.body === 'object' ? req.body : {};
  if (b.website) return res.status(200).json({ ok: true }); // honeypot: pretend success for bots
  const email = String(b.email || '').trim().toLowerCase().slice(0, 254);
  if (!EMAIL.test(email)) return res.status(400).json({ error: 'Please enter a valid email address.' });
  if (limited(req)) return res.status(429).json({ error: 'Too many sign-ups from this connection. Please try again later.' });
  const topics = Array.isArray(b.topics) ? b.topics.filter((t) => TOPICS.includes(t)).join(', ') : '';
  const source = String(b.source || '').replace(/[^\w/-]/g, '').slice(0, 80);
  const ok = await deliver(
    { to: TO, subject: `Hive Brief sign-up: ${email}`, intro: 'New Hive Brief newsletter subscriber from www.unifiedhive.com', fields: { Email: email, Topics: topics || 'All', Page: source, Time: new Date().toISOString() } },
    { name: 'Newsletter subscriber', email, company: null, message: `[Newsletter] Topics: ${topics || 'All'} | Page: ${source || '-'}` },
  );
  if (!ok) return res.status(502).json({ error: 'We could not save your sign-up. Please try again or email info@unifiedhive.com.' });
  return res.status(200).json({ ok: true });
}
