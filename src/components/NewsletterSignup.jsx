import React, { useId, useState } from 'react';
import { Mail, Check, Loader2 } from 'lucide-react';

const TOPICS = ['Security', 'Devices', 'Copilot', 'Automation', 'Product updates'];

/* Hive Brief newsletter sign-up. variant: "card" (sidebar / inline), "band" (full-width section) or "footer" (bare form). */
const NewsletterSignup = ({ variant = 'card', source = '' }) => {
  const id = useId();
  const [email, setEmail] = useState('');
  const [topics, setTopics] = useState([]);
  const [hp, setHp] = useState('');
  const [state, setState] = useState({ status: 'idle', msg: '' });

  const toggle = (t) => setTopics((a) => (a.includes(t) ? a.filter((x) => x !== t) : [...a, t]));
  const submit = async (e) => {
    e.preventDefault();
    if (!/^\S+@\S+\.\S{2,}$/.test(email.trim())) { setState({ status: 'error', msg: 'Please enter a valid email address.' }); return; }
    setState({ status: 'sending', msg: '' });
    try {
      const r = await fetch('/api/newsletter', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ email, topics, website: hp, source: source || window.location.pathname }) });
      const d = await r.json().catch(() => ({}));
      if (!r.ok) throw new Error(d.error || 'Something went wrong. Please try again.');
      setState({ status: 'done', msg: "You're on the list. The next Hive Brief lands in your inbox." });
      setEmail('');
    } catch (err) { setState({ status: 'error', msg: err.message }); }
  };

  const band = variant === 'band';
  if (variant === 'footer') {
    return state.status === 'done' ? <p className="flex items-start gap-2 text-sm font-semibold text-[#FFD700]" role="status"><Check size={16} className="mt-0.5 flex-none" aria-hidden="true" />{state.msg}</p> : (
      <form onSubmit={submit} className="space-y-3" noValidate>
        <label htmlFor={id} className="sr-only">Work email</label>
        <input id={id} type="email" autoComplete="email" required value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@company.com"
          className="w-full rounded-lg border border-white/15 bg-white/5 px-4 py-3 text-sm text-white placeholder-white/50 focus:border-[#FFD700] focus:outline-none focus:ring-2 focus:ring-[#FFD700]/40" />
        <input type="text" tabIndex={-1} autoComplete="off" value={hp} onChange={(e) => setHp(e.target.value)} className="hidden" aria-hidden="true" name="website" />
        <button type="submit" disabled={state.status === 'sending'} className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#FFD700] px-5 py-2.5 text-sm font-bold text-[#0C0E11] hover:bg-[#F0C800] disabled:opacity-60">{state.status === 'sending' && <Loader2 size={16} className="animate-spin" aria-hidden="true" />}Subscribe</button>
        {state.status === 'error' && <p className="text-sm text-red-300" role="alert">{state.msg}</p>}
      </form>
    );
  }
  return (
    <div className={band ? 'relative overflow-hidden rounded-3xl bg-[#0C0E11] p-8 md:p-12 text-white' : 'rounded-2xl border border-[#FFD700]/30 bg-[#0C0E11] p-6 text-white'}>
      {band && <div aria-hidden className="pointer-events-none absolute inset-0" style={{ background: 'radial-gradient(50% 80% at 90% 10%, rgba(255,215,0,.18), transparent 70%), radial-gradient(40% 70% at 0% 100%, rgba(6,182,212,.18), transparent 70%)' }} />}
      <div className={`relative ${band ? 'grid gap-8 md:grid-cols-[1fr_minmax(0,1.1fr)] md:items-center' : ''}`}>
        <div className="min-w-0">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#06B6D4]">Newsletter</p>
          <h2 className={`mt-2 font-heading font-bold ${band ? 'text-3xl md:text-4xl' : 'text-xl'}`}>The Hive Brief</h2>
          <p className="mt-2 text-sm text-white/70">One email a month: a Microsoft 365 security or automation tip from Hex and Buzz, our newest guides, and product updates. No spam, unsubscribe anytime.</p>
        </div>
        {state.status === 'done' ? (
          <p className="mt-4 flex items-center gap-2 rounded-xl bg-[#FFD700]/10 p-4 text-sm font-semibold text-[#FFD700]" role="status"><Check size={18} aria-hidden="true" />{state.msg}</p>
        ) : (
          <form onSubmit={submit} className="mt-4 min-w-0 space-y-3" noValidate>
            <label htmlFor={id} className="sr-only">Work email</label>
            <div className="flex flex-col gap-2 sm:flex-row">
              <div className="relative flex-1">
                <Mail size={16} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-white/40" aria-hidden="true" />
                <input id={id} type="email" autoComplete="email" required value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@company.com"
                  className="w-full rounded-xl border border-white/15 bg-white/5 py-3 pl-9 pr-3 text-sm text-white placeholder-white/40 focus:border-[#FFD700] focus:outline-none focus:ring-2 focus:ring-[#FFD700]/40" />
              </div>
              <button type="submit" disabled={state.status === 'sending'} className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#FFD700] px-5 py-3 text-sm font-bold text-[#0C0E11] hover:bg-[#F0C800] disabled:opacity-60">
                {state.status === 'sending' ? <Loader2 size={16} className="animate-spin" aria-hidden="true" /> : null}Subscribe
              </button>
            </div>
            <input type="text" tabIndex={-1} autoComplete="off" value={hp} onChange={(e) => setHp(e.target.value)} className="hidden" aria-hidden="true" name="website" />
            <fieldset className="flex flex-wrap gap-2">
              <legend className="sr-only">Topics you care about (optional)</legend>
              {TOPICS.map((t) => (
                <button key={t} type="button" onClick={() => toggle(t)} aria-pressed={topics.includes(t)}
                  className={`rounded-full border px-3 py-1 text-xs font-medium ${topics.includes(t) ? 'border-[#FFD700] bg-[#FFD700]/15 text-[#FFD700]' : 'border-white/15 text-white/60 hover:text-white'}`}>{t}</button>
              ))}
            </fieldset>
            {state.status === 'error' && <p className="text-sm text-red-300" role="alert">{state.msg}</p>}
            <p className="text-xs text-white/60">By subscribing you agree to our <a href="/privacy" className="underline hover:text-white">privacy policy</a>.</p>
          </form>
        )}
      </div>
    </div>
  );
};

export default NewsletterSignup;
