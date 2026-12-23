// Sends a form to our own server, which emails the team and saves a copy. Resolves with the reference number.
export async function submitLead(data) {
  let r;
  try {
    r = await fetch('/api/lead', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ page: window.location.pathname, ...data }) });
  } catch {
    throw Object.assign(new Error('You seem to be offline. Please check your connection and try again.'), { errors: {} });
  }
  const d = await r.json().catch(() => ({}));
  if (!r.ok) throw Object.assign(new Error(d.error || 'We could not send your message. Please email info@unifiedhive.com.'), { errors: d.errors || {} });
  return d.ref;
}
