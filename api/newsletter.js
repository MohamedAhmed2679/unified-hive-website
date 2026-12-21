// Hive Brief newsletter sign-up: validates the address and emails it to the Unified Hive inbox through
// Microsoft Graph (same app registration as the ticket form). No address is stored on the web server.
const TO = process.env.NEWSLETTER_EMAIL || process.env.SUPPORT_EMAIL || 'info@unifiedhive.com';
const G = { tenant: process.env.GRAPH_TENANT_ID, client: process.env.GRAPH_CLIENT_ID, secret: process.env.GRAPH_CLIENT_SECRET, sender: process.env.GRAPH_SENDER || 'info@unifiedhive.com' };
let tokenCache = { value: '', exp: 0 };
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const EMAIL = /^[^\s@<>()[\]\\,;:"]{1,64}@[A-Za-z0-9.-]{1,190}\.[A-Za-z]{2,24}$/;
const TOPICS = ['Security', 'Devices', 'Copilot', 'Automation', 'Product updates'];
const hits = new Map();

async function token() {
  if (tokenCache.value && Date.now() < tokenCache.exp - 60_000) return tokenCache.value;
  const r = await fetch(`https://login.microsoftonline.com/${encodeURIComponent(G.tenant)}/oauth2/v2.0/token`, {
    method: 'POST', headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: new URLSearchParams({ client_id: G.client, client_secret: G.secret, scope: 'https://graph.microsoft.com/.default', grant_type: 'client_credentials' }),
  });
  const d = await r.json().catch(() => ({}));
  if (!r.ok || !d.access_token) throw new Error(`token ${r.status}`);
  tokenCache = { value: d.access_token, exp: Date.now() + (d.expires_in || 3600) * 1000 };
  return tokenCache.value;
}

export default async function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store');
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' });
  const ip = (req.headers['x-forwarded-for'] || '').split(',')[0].trim() || 'unknown';
  const now = Date.now();
  const list = (hits.get(ip) || []).filter((t) => now - t < 10 * 60_000);
  if (list.length >= 5) return res.status(429).json({ error: 'Too many sign-ups from this connection. Please try again later.' });
  hits.set(ip, [...list, now]);
  if (hits.size > 5000) hits.clear();

  const b = req.body && typeof req.body === 'object' ? req.body : {};
  if (b.website) return res.status(200).json({ ok: true }); // honeypot: pretend success for bots
  const email = String(b.email || '').trim().toLowerCase().slice(0, 254);
  if (!EMAIL.test(email)) return res.status(400).json({ error: 'Please enter a valid email address.' });
  const topics = Array.isArray(b.topics) ? b.topics.filter((t) => TOPICS.includes(t)) : [];
  const source = String(b.source || '').replace(/[^\w/-]/g, '').slice(0, 80);
  if (!(G.tenant && G.client && G.secret)) return res.status(503).json({ error: 'Sign-up is unavailable right now. Please email info@unifiedhive.com.' });

  try {
    const t = await token();
    const rows = { Email: email, Topics: topics.join(', ') || 'All', Page: source || '-', Time: new Date().toISOString() };
    const html = `<p>New Hive Brief newsletter subscriber from www.unifiedhive.com</p><table style="font-family:Segoe UI,Arial,sans-serif;font-size:14px">${Object.entries(rows).map(([k, v]) => `<tr><th align="left" style="padding:4px 10px;background:#f3f4f6">${esc(k)}</th><td style="padding:4px 10px">${esc(v)}</td></tr>`).join('')}</table>`;
    const r = await fetch(`https://graph.microsoft.com/v1.0/users/${encodeURIComponent(G.sender)}/sendMail`, {
      method: 'POST', headers: { Authorization: `Bearer ${t}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({ message: { subject: `Hive Brief sign-up: ${email}`, body: { contentType: 'HTML', content: html }, toRecipients: [{ emailAddress: { address: TO } }] }, saveToSentItems: false }),
    });
    if (r.status !== 202) throw new Error(`sendMail ${r.status}`);
    return res.status(200).json({ ok: true });
  } catch (e) {
    console.error('newsletter', e.message);
    return res.status(502).json({ error: 'We could not save your sign-up. Please try again or email info@unifiedhive.com.' });
  }
}
