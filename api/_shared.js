// Shared helpers for the website's API routes: input cleaning, rate limits, mail through Microsoft Graph,
// and saving enquiries to the database. Secrets are read from environment variables only.
import { randomInt } from 'node:crypto';

const G = { tenant: process.env.GRAPH_TENANT_ID, client: process.env.GRAPH_CLIENT_ID, secret: process.env.GRAPH_CLIENT_SECRET, sender: process.env.GRAPH_SENDER || 'info@unifiedhive.com' };
let tokenCache = { value: '', exp: 0 };

export const EMAIL = /^[^\s@<>()[\]\\,;:"]{1,64}@[A-Za-z0-9.-]{1,190}\.[A-Za-z]{2,24}$/;
export const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
export const clean = (v, n) => String(v ?? '').replace(/[\u0000-\u0008\u000B-\u001F\u007F]/g, '').trim().slice(0, n);
export const oneLine = (v, n) => clean(v, n).replace(/\s+/g, ' ');
export const redact = (s) => s.replace(/\b(?:\d[ -]?){13,19}\b/g, '[redacted number]').replace(/\b(password|passcode|pwd|mfa code|otp)\s*[:=]\s*\S+/gi, '$1: [redacted]');
export const mailReady = () => Boolean(G.tenant && G.client && G.secret);

const ALPHABET = '23456789ABCDEFGHJKLMNPQRSTUVWXYZ';
export const makeRef = (prefix = 'UH') => `${prefix}-${new Date().toISOString().slice(2, 10).replace(/-/g, '')}-${Array.from({ length: 5 }, () => ALPHABET[randomInt(ALPHABET.length)]).join('')}`;

// Per-visitor limit plus a site-wide ceiling. The visitor address comes from a header a caller can fake,
// so the ceiling is what really protects the mailbox and the AI quota.
export function limiter({ windowMs, perIp, total }) {
  const hits = new Map();
  let all = [];
  return (req) => {
    const now = Date.now();
    const ip = String(req.headers['x-forwarded-for'] || '').split(',')[0].trim().slice(0, 64) || req.socket?.remoteAddress || 'unknown';
    all = all.filter((t) => now - t < windowMs);
    const mine = (hits.get(ip) || []).filter((t) => now - t < windowMs);
    if (mine.length >= perIp || all.length >= total) return true;
    mine.push(now); all.push(now); hits.set(ip, mine);
    if (hits.size > 5000) for (const [k, v] of hits) if (!v.some((t) => now - t < windowMs)) hits.delete(k);
    return false;
  };
}

async function graphToken() {
  if (tokenCache.value && Date.now() < tokenCache.exp - 60_000) return tokenCache.value;
  const r = await fetch(`https://login.microsoftonline.com/${encodeURIComponent(G.tenant)}/oauth2/v2.0/token`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: new URLSearchParams({ client_id: G.client, client_secret: G.secret, scope: 'https://graph.microsoft.com/.default', grant_type: 'client_credentials' }),
    signal: AbortSignal.timeout(15_000),
  });
  const d = await r.json().catch(() => ({}));
  if (!r.ok || !d.access_token) throw new Error(`token ${r.status} ${d.error || ''}`);
  tokenCache = { value: d.access_token, exp: Date.now() + (d.expires_in || 3600) * 1000 };
  return tokenCache.value;
}

export async function sendMail({ to, subject, intro, fields, replyTo }) {
  if (!mailReady()) throw new Error('mail not configured');
  const rows = Object.entries(fields).map(([k, v]) => `<tr><th align="left" style="padding:6px 12px;background:#f3f4f6;vertical-align:top">${esc(k)}</th><td style="padding:6px 12px;white-space:pre-wrap">${esc(v || '-')}</td></tr>`).join('');
  const token = await graphToken();
  const r = await fetch(`https://graph.microsoft.com/v1.0/users/${encodeURIComponent(G.sender)}/sendMail`, {
    method: 'POST',
    headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' },
    signal: AbortSignal.timeout(15_000),
    body: JSON.stringify({
      message: {
        subject: oneLine(subject, 240),
        body: { contentType: 'HTML', content: `<p>${esc(intro)}</p><table style="border-collapse:collapse;font-family:Segoe UI,Arial,sans-serif;font-size:14px">${rows}</table>` },
        toRecipients: [{ emailAddress: { address: to } }],
        ...(replyTo ? { replyTo: [{ emailAddress: { address: replyTo } }] } : {}),
      },
      saveToSentItems: false,
    }),
  });
  if (r.status !== 202) throw new Error(`sendMail ${r.status}`);
}

// Database copy. This publishable key can only add rows to contact_submissions; row level security blocks reading.
const DB_URL = process.env.SUPABASE_URL || 'https://njwkyizelosrvggskawl.supabase.co';
const DB_KEY = process.env.SUPABASE_ANON_KEY || 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im5qd2t5aXplbG9zcnZnZ3NrYXdsIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjM4NDI2NTAsImV4cCI6MjA3OTQxODY1MH0.5bJOqXCx1wbbuYr6kJBSgXt9GoLPpL-YqA6kMkZFJp8';
export async function saveEnquiry({ name, email, company, message }) {
  const r = await fetch(`${DB_URL}/rest/v1/contact_submissions`, {
    method: 'POST',
    headers: { apikey: DB_KEY, Authorization: `Bearer ${DB_KEY}`, 'Content-Type': 'application/json', Prefer: 'return=minimal' },
    signal: AbortSignal.timeout(8_000),
    body: JSON.stringify([{ name, email, company: company || null, message }]),
  });
  if (!r.ok) throw new Error(`database ${r.status}`);
}

// Email the team and save a copy at the same time. One of the two is enough for the visitor's message to be safe.
export async function deliver(mail, row) {
  const [m, d] = await Promise.allSettled([sendMail(mail), saveEnquiry(row)]);
  if (m.status === 'rejected') console.error('Enquiry email failed:', m.reason?.message);
  if (d.status === 'rejected') console.error('Enquiry database copy failed:', d.reason?.message);
  return m.status === 'fulfilled' || d.status === 'fulfilled';
}
