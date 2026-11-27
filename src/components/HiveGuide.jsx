import React, { useEffect, useMemo, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ArrowRight, ArrowLeft, Map } from 'lucide-react';

export const CHARACTERS = {
  hex: {
    name: 'Hex',
    role: 'Guardian bee · Security & Help Desk',
    img: '/characters/hex.webp',
    sm: '/characters/hex-sm.webp',
    tagline: 'Secured. Automated. Handled.',
  },
  buzz: {
    name: 'Buzz',
    role: 'Robot bee · Automation & Copilot',
    img: '/characters/buzz.webp',
    sm: '/characters/buzz-sm.webp',
    tagline: 'Always on. Always working.',
  },
};

/* The guided tour, in order */
export const TOUR = [
  { path: '/', who: 'hex', title: "Hi, I'm Hex", text: "I look after Unified Hive's clients. We build, automate, secure and manage Microsoft 365, all in one hive. Let me show you around." },
  { path: '/solutions', who: 'hex', title: 'What we do', text: 'Migration, Secure 365, Copilot readiness, automation and managed services. Pick the one that matches where you are today.' },
  { path: '/global-help-desk', who: 'hex', title: 'Our Global Help Desk', text: 'This is my headset job: Tier 1 and Tier 2 support for your people in any country, with average incident resolution under 4 hours.' },
  { path: '/approach', who: 'buzz', title: "Hi, I'm Buzz", text: "I'm the automation bot. Here's how we work, step by step, from assessment to the work that runs quietly in the background." },
  { path: '/products', who: 'buzz', title: 'Apps we built', text: 'Zaylo, Skolza and HALA: products we designed, built and run ourselves.' },
  { path: '/outcomes', who: 'hex', title: 'Real outcomes', text: 'See what we deliver for clients such as Vantage, OhBaby, Evolve Solutions, The Best Track and Negotiations.com.' },
  { path: '/support', who: 'hex', title: 'Need help?', text: 'Existing clients can email support@unifiedhive.com or open a ticket here. I read every one.' },
  { path: '/book-demo', who: 'buzz', title: 'Ready when you are', text: 'Book a free consultation and we will start with a Hive Health Check of your Microsoft 365. Thanks for touring with us!' },
];

/* A short tip for pages visited outside the tour */
const TIPS = {
  '/': { who: 'hex', text: 'Want a quick tour of the site? It takes about a minute.' },
  '/solutions': { who: 'hex', text: 'Not sure which service fits? Book a free consultation and we will tell you honestly.' },
  '/global-help-desk': { who: 'hex', text: 'Zero Trust, zero drama. Your people get help in their own time zone.' },
  '/approach': { who: 'buzz', text: 'Every automation we build is secure by design and monitored after go-live.' },
  '/products': { who: 'buzz', text: 'Click any product to open it live.' },
  '/outcomes': { who: 'hex', text: 'Every client listed here is real. Ask us for a reference.' },
  '/support': { who: 'hex', text: 'Pick a priority on the ticket so we can respond in the right time frame.' },
  '/about': { who: 'buzz', text: "Hex and I are the hive's team mascots. The real team is just as friendly." },
  '/book-demo': { who: 'buzz', text: 'Pick a time that suits you; the consultation is free.' },
  '/contact': { who: 'hex', text: 'Prefer email? info@unifiedhive.com reaches the whole team.' },
  '/trust-center': { who: 'hex', text: 'Security is my favourite subject. Everything here is how we protect your data.' },
};

const store = {
  get(k) { try { return window.localStorage.getItem(k); } catch { return null; } },
  set(k, v) { try { window.localStorage.setItem(k, v); } catch { /* ignore */ } },
  sget(k) { try { return window.sessionStorage.getItem(k); } catch { return null; } },
  sset(k, v) { try { window.sessionStorage.setItem(k, v); } catch { /* ignore */ } },
};

const HiveGuide = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const path = location.pathname.replace(/\/$/, '') || '/';
  const [step, setStep] = useState(null); // tour step index or null
  const [open, setOpen] = useState(false);
  const [muted, setMuted] = useState(() => store.get('uh_guide_muted') === '1');

  // First visit: Hex introduces himself and offers the tour
  useEffect(() => {
    if (step !== null || muted) return;
    let t;
    const tryOpen = () => {
      // Wait until the visitor has answered the cookie banner
      if (!store.get('cookie-consent')) { t = setTimeout(tryOpen, 1500); return; }
      const seen = store.sget(`uh_tip_${path}`);
      if (path === '/' && !store.get('uh_tour_offered')) { setOpen(true); return; }
      if (TIPS[path] && !seen) { setOpen(true); store.sset(`uh_tip_${path}`, '1'); }
    };
    t = setTimeout(tryOpen, 2200);
    return () => clearTimeout(t);
  }, [path, step, muted]);

  const tourStep = step !== null ? TOUR[step] : null;
  const intro = path === '/' && step === null && !store.get('uh_tour_offered');
  const tip = TIPS[path];
  const who = tourStep ? tourStep.who : (tip ? tip.who : 'hex');
  const ch = CHARACTERS[who];

  const go = (i) => {
    if (i < 0 || i >= TOUR.length) { endTour(); return; }
    setStep(i); setOpen(true);
    if (TOUR[i].path !== path) navigate(TOUR[i].path);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };
  const startTour = () => { store.set('uh_tour_offered', '1'); go(0); };
  const endTour = () => { store.set('uh_tour_offered', '1'); setStep(null); setOpen(false); };
  const close = () => { if (step !== null) endTour(); else { store.set('uh_tour_offered', '1'); setOpen(false); } };
  const mute = () => { store.set('uh_guide_muted', '1'); setMuted(true); endTour(); };

  // Allow other components (e.g. the Meet the Hive section) to start the tour
  useEffect(() => {
    const h = () => { setMuted(false); store.set('uh_guide_muted', '0'); startTour(); };
    window.addEventListener('uh:start-tour', h);
    return () => window.removeEventListener('uh:start-tour', h);
  });

  const body = useMemo(() => {
    if (tourStep) return { title: tourStep.title, text: tourStep.text };
    if (intro) return { title: "Hi, I'm Hex", text: "Welcome to Unified Hive. Build, Automate, Secure, Manage: all in one hive. Want a one-minute tour of the site?" };
    return tip ? { title: `${ch.name} says`, text: tip.text } : { title: `${ch.name} here`, text: 'Want a quick tour of the site?' };
  }, [tourStep, intro, tip, ch.name]);

  if (['/login', '/signup', '/dashboard'].includes(path)) return null;

  return (
    <div className="fixed bottom-[104px] right-3 md:right-5 z-[1200] flex items-end gap-1 pointer-events-none" aria-live="polite">
      <AnimatePresence>
        {open && (
          <motion.div
            key={`${who}-${step}-${path}`}
            initial={{ opacity: 0, y: 12, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.97 }}
            transition={{ duration: 0.22 }}
            className="pointer-events-auto mb-20 w-[min(300px,calc(100vw-130px))] rounded-2xl border border-[#FFD700]/30 bg-[#121519]/95 backdrop-blur p-4 text-white shadow-2xl"
            role="dialog"
            aria-label={`${ch.name}, your guide`}
          >
            <div className="flex items-start justify-between gap-2">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-wider text-[#06B6D4]">{ch.name} · {step !== null ? `Tour ${step + 1} of ${TOUR.length}` : 'Your guide'}</p>
                <p className="mt-1 font-heading text-base font-bold leading-snug">{body.title}</p>
              </div>
              <button onClick={close} className="rounded-md p-1 text-white/50 hover:bg-white/10 hover:text-white" aria-label="Close guide"><X size={16} /></button>
            </div>
            <p className="mt-2 text-sm leading-relaxed text-white/80">{body.text}</p>

            {step !== null ? (
              <div className="mt-3 flex items-center justify-between gap-2">
                <button onClick={() => go(step - 1)} disabled={step === 0} className="inline-flex items-center gap-1 rounded-lg px-2.5 py-1.5 text-xs font-semibold text-white/70 hover:bg-white/10 disabled:opacity-30"><ArrowLeft size={14} />Back</button>
                <div className="flex gap-1">{TOUR.map((_, i) => <span key={i} className={`h-1.5 w-1.5 rounded-full ${i === step ? 'bg-[#FFD700]' : 'bg-white/20'}`} />)}</div>
                <button onClick={() => go(step + 1)} className="inline-flex items-center gap-1 rounded-lg bg-[#FFD700] px-3 py-1.5 text-xs font-bold text-[#0C0E11] hover:bg-[#F0C800]">{step === TOUR.length - 1 ? 'Finish' : 'Next'}<ArrowRight size={14} /></button>
              </div>
            ) : (
              <div className="mt-3 flex flex-wrap items-center gap-2">
                <button onClick={startTour} className="inline-flex items-center gap-1.5 rounded-lg bg-[#FFD700] px-3 py-1.5 text-xs font-bold text-[#0C0E11] hover:bg-[#F0C800]"><Map size={14} />Take the tour</button>
                <button onClick={close} className="rounded-lg px-2.5 py-1.5 text-xs font-semibold text-white/70 hover:bg-white/10">Not now</button>
                <button onClick={mute} className="ml-auto text-[11px] text-white/40 underline-offset-2 hover:text-white/70 hover:underline">Don't show tips</button>
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Full-body character that flies in and keeps hovering */}
      <AnimatePresence mode="wait">
        <motion.button
          key={who}
          onClick={() => { setMuted(false); store.set('uh_guide_muted', '0'); setOpen((o) => !o); }}
          initial={{ x: 160, y: -60, rotate: 18, opacity: 0 }}
          animate={{ x: 0, y: 0, rotate: 0, opacity: 1 }}
          exit={{ x: 160, y: -80, rotate: 20, opacity: 0 }}
          transition={{ type: 'spring', stiffness: 70, damping: 14 }}
          className="pointer-events-auto relative shrink-0 cursor-pointer bg-transparent focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FFD700] rounded-2xl"
          aria-label={open ? `Hide ${ch.name}` : `Talk to ${ch.name}, your guide`}
        >
          <motion.div
            animate={{ y: [0, -10, 0, -6, 0], rotate: [0, -3, 0, 3, 0], x: [0, -4, 0, 4, 0] }}
            transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
            whileHover={{ scale: 1.08, rotate: -4 }}
          >
            <img src={ch.img} alt="" className="h-[96px] w-auto md:h-[120px] drop-shadow-[0_10px_18px_rgba(0,0,0,0.35)] select-none" draggable="false" />
          </motion.div>
          <motion.span
            animate={{ scaleX: [1, 0.8, 1, 0.85, 1], opacity: [0.35, 0.2, 0.35, 0.22, 0.35] }}
            transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute -bottom-2 left-1/2 h-2 w-14 -translate-x-1/2 rounded-full bg-black/40 blur-[3px]"
          />
          {!open && <span className="absolute top-1 right-1 h-3.5 w-3.5 rounded-full border-2 border-white bg-[#06B6D4] animate-pulse" />}
        </motion.button>
      </AnimatePresence>
    </div>
  );
};

export default HiveGuide;
