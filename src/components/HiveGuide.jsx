import React, { useEffect, useMemo, useRef, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence, useMotionValue, useDragControls } from 'framer-motion';
import { X, ArrowRight, ArrowLeft, Map } from 'lucide-react';
import Bee3D from '@/components/Bee3D';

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
  { path: '/global-help-desk', who: 'hex', title: 'Our Global Help Desk', text: 'This is my headset job: Tier 1 and Tier 2 support for your people in any country, with a guaranteed response within 24 hours and usually a pick-up in under 30 minutes.' },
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

const FORM_PAGES = ['/contact', '/support', '/book-demo', '/pricing-engage'];

const HiveGuide = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const path = location.pathname.replace(/\/$/, '') || '/';
  const [step, setStep] = useState(null); // tour step index or null
  const [open, setOpen] = useState(false);
  const [muted, setMuted] = useState(() => store.get('uh_guide_muted') === '1');

  // First visit: Hex introduces himself and offers the tour
  useEffect(() => {
    if (step !== null || muted) return undefined;
    // Never opens by itself on phones or on pages with a form, where the card would cover what people came for
    if (window.innerWidth < 1024 || FORM_PAGES.includes(path)) return undefined;
    let t;
    const tryOpen = () => {
      // Wait until the visitor has answered the cookie banner
      if (!store.get('cookie-consent')) { t = setTimeout(tryOpen, 1500); return; }
      const seen = store.sget(`uh_tip_${path}`);
      if (path === '/' && !store.get('uh_tour_offered')) { setOpen(true); return; }
      if (TIPS[path] && !seen) { setOpen(true); store.sset(`uh_tip_${path}`, '1'); }
    };
    // Waits until the visitor has started reading further down
    const onScroll = () => { if (window.scrollY > window.innerHeight * 0.6) { window.removeEventListener('scroll', onScroll); t = setTimeout(tryOpen, 600); } };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => { clearTimeout(t); window.removeEventListener('scroll', onScroll); };
  }, [path, step, muted]);

  const tourStep = step !== null ? TOUR[step] : null;
  const intro = path === '/' && step === null && !store.get('uh_tour_offered');
  const tip = TIPS[path];
  const who = tourStep ? tourStep.who : (tip ? tip.who : 'hex');
  const ch = CHARACTERS[who];

  const go = (i) => {
    if (i < 0 || i >= TOUR.length) { endTour(); return; }
    setStep(i); setOpen(true); setTimeout(() => { setAction('wave'); setTimeout(() => setAction(null), 1200); }, 300);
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

  /* ── Position: the guide stays where it is. It only moves when a visitor drags it. ── */
  const [dir, setDir] = useState(0); // leans toward the drag direction
  const mx = useMotionValue(0), my = useMotionValue(0);
  const controls = useDragControls();
  const box = useRef(null);
  const dragged = useRef(false);
  const [side, setSide] = useState({ left: true, up: true }); // where the speech card opens
  const [action, setAction] = useState(null); // 'grab' | 'spin' | 'flip' | null
  const [quip, setQuip] = useState(null);
  const say = (text, ms = 1800) => { setQuip(text); clearTimeout(say.t); say.t = setTimeout(() => setQuip(null), ms); };
  const [limits, setLimits] = useState({ left: 0, right: 0, top: 0, bottom: 0 });
  // Keep the character on screen: offsets are measured from its dock at the bottom right
  const settle = () => {
    const el = box.current; if (!el) return;
    const r = el.getBoundingClientRect(), w = window.innerWidth, h = window.innerHeight;
    const homeX = r.left - mx.get(), homeY = r.top - my.get();
    const lim = { left: 8 - homeX, right: Math.max(8 - homeX, w - r.width - 8 - homeX), top: 80 - homeY, bottom: Math.max(80 - homeY, h - r.height - 8 - homeY) };
    mx.set(Math.min(lim.right, Math.max(lim.left, mx.get()))); my.set(Math.min(lim.bottom, Math.max(lim.top, my.get())));
    setLimits(lim);
    const x = homeX + mx.get() + r.width / 2, y = homeY + my.get() + r.height / 2;
    setSide({ left: x > w / 2, up: y > h / 2 });
  };
  useEffect(() => {
    try { const [x, y] = JSON.parse(store.get('uh_guide_pos') || '[0,0]'); mx.set(Number(x) || 0); my.set(Number(y) || 0); } catch { /* ignore */ }
    const t = setTimeout(settle, 60);
    window.addEventListener('resize', settle);
    return () => { clearTimeout(t); window.removeEventListener('resize', settle); };
  }, []);

  /* ── Drag & play ── */
  const GRAB = ['Hey! Put me down!', 'Whoa, easy!', 'Bzzzt! Where are we going?', 'I can fly, you know.'];
  const LAND = ['Wheee!', 'Again! Again!', 'Zero Trust, zero drama.', 'Nice throw!', 'Secured. Automated. Handled.'];
  const pick = (a) => a[Math.floor(Math.random() * a.length)];
  const onDragStart = () => { document.body.style.userSelect = 'none'; dragged.current = true; setOpen(false); setAction('grab'); say(pick(GRAB), 2500); };
  const onDrag = (_, info) => { if (Math.abs(info.velocity.x) > 40) setDir(info.velocity.x < 0 ? -1 : 1); };
  const onDragEnd = () => {
    document.body.style.userSelect = '';
    setDir(0); setAction('spin'); say(pick(LAND));
    settle();
    store.set('uh_guide_pos', JSON.stringify([Math.round(mx.get()), Math.round(my.get())]));
    setTimeout(() => setAction(null), 900);
    setTimeout(() => { dragged.current = false; }, 50);
  };
  const emote = (name, line, ms = 1300) => { setAction(name); if (line) say(line); clearTimeout(emote.t); emote.t = setTimeout(() => setAction(null), ms); };
  const HELLO = ['Hi there!', 'Need a hand?', 'Click me for a tour!', 'Psst, try dragging me.', 'Bzz bzz!'];
  const onHoverStart = () => { if (!dragged.current && !action) emote(Math.random() < 0.5 ? 'hop' : 'wave', pick(HELLO), 900); };
  const onDouble = () => { setAction('flip'); say(pick(LAND)); setTimeout(() => setAction(null), 1100); };
  const body = useMemo(() => {
    if (tourStep) return { title: tourStep.title, text: tourStep.text };
    if (intro) return { title: "Hi, I'm Hex", text: "Welcome to Unified Hive. Build, Automate, Secure, Manage: all in one hive. Want a one-minute tour of the site?" };
    return tip ? { title: `${ch.name} says`, text: tip.text } : { title: `${ch.name} here`, text: 'Want a quick tour of the site?' };
  }, [tourStep, intro, tip, ch.name]);

  // On phones the step slides have their own guide, so the docked one would only cover them
  if (step === null && /^\/(blog|solutions|approach)(\/|$)/.test(path) && typeof window !== 'undefined' && window.innerWidth < 768) return null;

  const px = typeof window !== 'undefined' && window.innerWidth < 768 ? 60 : 104;
  return (
    <motion.div
      ref={box}
      className="pointer-events-none fixed bottom-24 right-3 z-[1200] md:bottom-28 md:right-5"
      style={{ x: mx, y: my }}
      drag dragListener={false} dragControls={controls} dragMomentum={false} dragElastic={0} dragConstraints={limits}
      onDragStart={onDragStart} onDrag={onDrag} onDragEnd={onDragEnd}
      aria-live="polite"
    >
      <AnimatePresence>
        {open && (
          <motion.div
            key={`${who}-${step}-${path}`}
            initial={{ opacity: 0, y: 12, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.97 }}
            transition={{ duration: 0.22 }}
            className={`pointer-events-auto absolute w-[min(300px,calc(100vw-120px))] ${side.left ? 'right-full mr-2' : 'left-full ml-2'} ${side.up ? 'bottom-0' : 'top-0'} rounded-2xl border border-[#FFD700]/30 bg-[#121519]/95 backdrop-blur p-4 text-white shadow-2xl dark`}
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

      {/* Full-body character: stays in its dock until someone drags it */}
      <motion.div
        className="pointer-events-auto relative shrink-0"
        style={{ perspective: 600, touchAction: 'none' }}
        animate={{ scale: action === 'grab' ? 1.12 : 1 }}
        onPointerDown={(e) => controls.start(e)}
        onDoubleClick={onDouble}
      >
        <AnimatePresence>
          {quip && (
            <motion.span
              key={quip}
              initial={{ opacity: 0, y: 6, scale: 0.8 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -6 }}
              className="pointer-events-none absolute -top-9 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-[#FFD700] px-3 py-1 text-xs font-bold text-[#0C0E11] shadow-lg"
            >{quip}</motion.span>
          )}
        </AnimatePresence>
        <AnimatePresence mode="wait">
          <motion.button
            key={who}
            onClick={() => { if (dragged.current) return; setMuted(false); store.set('uh_guide_muted', '0'); settle(); setOpen((o) => !o); emote(['happy', 'nod', 'spin'][Math.floor(Math.random() * 3)], null, 1200); }}
            onHoverStart={onHoverStart}
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.8, opacity: 0 }}
            transition={{ type: 'spring', stiffness: 70, damping: 14 }}
            className="relative cursor-grab bg-transparent focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FFD700] rounded-2xl"
            style={{ transformStyle: 'preserve-3d' }}
            aria-label={open ? `Hide ${ch.name}` : `Talk to ${ch.name}, your guide (you can drag me)`}
            title="Click to talk, drag to play, double-click for a trick"
          >
            {/* leans toward the drag direction */}
            <motion.div
              animate={{ rotateZ: dir * 7 }}
              transition={{ type: 'spring', stiffness: 60, damping: 12 }}
              style={{ transformStyle: 'preserve-3d' }}
            >
              {/* idle hover + gentle 3D sway */}
              <motion.div
                animate={{ y: [0, -4, 0] }}
                transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
                whileHover={{ scale: 1.1, rotateY: -18 }}
                style={{ transformStyle: 'preserve-3d' }}
              >
                <Bee3D
                  who={who}
                  turn={dir}
                  action={action}
                  size={px}
                  fallback={<img src={ch.img} alt="" draggable="false" className="absolute inset-0 h-full w-full object-contain select-none" />}
                  className="drop-shadow-[0_14px_14px_rgba(0,0,0,0.3)]"
                />

              </motion.div>
            </motion.div>
            {!open && <span className="absolute top-1 right-1 h-3.5 w-3.5 rounded-full border-2 border-white bg-[#06B6D4] animate-pulse" />}
          </motion.button>
        </AnimatePresence>
        {/* ground shadow shrinks as the character goes "further" away */}
        <motion.span
          animate={{ scaleX: [1, 0.8, 1, 0.85, 1], opacity: [0.35, 0.2, 0.35, 0.22, 0.35] }}
          transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute -bottom-2 left-1/2 -ml-7 h-2 w-14 rounded-full bg-black/40 blur-[3px]"
        />
      </motion.div>
    </motion.div>
  );
};

export default HiveGuide;
