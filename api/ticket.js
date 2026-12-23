// Support tickets: validated here, then emailed to support@unifiedhive.com through Microsoft Graph.
// Tickets are not copied to the website database because they can describe a client's security problem.
import { EMAIL, clean, oneLine, redact, makeRef, limiter, sendMail } from './_shared.js';

const TO = process.env.SUPPORT_EMAIL || 'support@unifiedhive.com';
const CATEGORIES = ['Microsoft 365', 'Sign-in / identity', 'Outlook / email', 'Teams', 'SharePoint / OneDrive', 'Device / Intune',
  'Security concern', 'Network / VPN', 'Software / application', 'Access request', 'New employee', 'Employee departure',
  'Automation problem', 'Cloud / Azure', 'Billing / licensing', 'Something else'];
const PRIORITIES = ['Low', 'Normal', 'High', 'Urgent'];
const limited = limiter({ windowMs: 10 * 60_000, perIp: 5, total: 80 });

export default async function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store');
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' });
  const b = req.body && typeof req.body === 'object' ? req.body : {};
  if (b.website) return res.status(200).json({ ok: true }); // honeypot: silently drop bots
  const t = {
    name: oneLine(b.name, 120), email: oneLine(b.email, 254), company: oneLine(b.company, 160),
    category: CATEGORIES.includes(b.category) ? b.category : 'Something else',
    priority: PRIORITIES.includes(b.priority) ? b.priority : 'Normal',
    affected: oneLine(b.affected, 120), started: oneLine(b.started, 120),
    subject: redact(oneLine(b.subject, 160)), description: redact(clean(b.description, 5000)),
  };
  if (!t.name || !EMAIL.test(t.email) || !t.subject || t.description.length < 10) return res.status(400).json({ error: 'invalid' });
  if (limited(req)) return res.status(429).json({ error: 'rate_limited' });

  const ref = makeRef();
  try {
    await sendMail({
      to: TO, replyTo: t.email, subject: `[${t.priority}] ${t.category}: ${t.subject} (${ref})`, intro: 'New support ticket from www.unifiedhive.com',
      fields: { Reference: ref, Name: t.name, Email: t.email, Company: t.company, Category: t.category, Priority: t.priority, 'Who is affected': t.affected, Started: t.started, Subject: t.subject, Description: t.description },
    });
    return res.status(200).json({ ok: true, ref });
  } catch (e) {
    console.error('Ticket email failed:', String(e?.message || e).slice(0, 200));
    return res.status(502).json({ error: 'upstream', ref });
  }
}
