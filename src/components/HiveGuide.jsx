import React, { useEffect, useMemo, useRef, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence, useMotionValue, animate } from 'framer-motion';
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

  /* ── Roaming: the character flies around the whole screen ── */
  const [pos, setPos] = useState({ x: 0, y: 0, home: true });
  const [dir, setDir] = useState(-1); // -1 flying left, 1 flying right
  const mx = useMotionValue(0), my = useMotionValue(0);
  const pausedUntil = useRef(0);
  const flight = useRef([]);
  const trickRef = useRef(null);
  const dragged = useRef(false);
  const [action, setAction] = useState(null); // 'grab' | 'spin' | 'flip' | null
  const [quip, setQuip] = useState(null);
  const say = (text, ms = 1800) => { setQuip(text); clearTimeout(say.t); say.t = setTimeout(() => setQuip(null), ms); };
  useEffect(() => {
    const sp = { type: 'spring', stiffness: 22, damping: 11, mass: 1.4 };
    const a = animate(mx, pos.x, sp), b = animate(my, pos.y, sp);
    flight.current = [a, b];
    const t = setTimeout(() => setDir(0), 2200);
    return () => { a.stop(); b.stop(); clearTimeout(t); };
  }, [pos.x, pos.y]);
  const reduce = useRef(false);
  useEffect(() => {
    try { reduce.current = window.matchMedia('(prefers-reduced-motion: reduce)').matches; } catch { /* ignore */ }
  }, []);
  // Offsets are relative to the home spot (bottom-right), so negative x = left, negative y = up
  const pickSpot = () => {
    const w = window.innerWidth, h = window.innerHeight;
    const size = w < 768 ? 96 : 120;
    const maxX = w - size - 40, maxY = h - size - 220;
    return { x: Math.round(Math.random() * maxX), y: Math.round(Math.random() * Math.max(maxY, 0)) };
  };
  useEffect(() => {
    if (open || reduce.current) { setPos((p) => (p.home ? p : { x: 0, y: 0, home: true })); return; }
    let t;
    const fly = () => {
      if (Date.now() < pausedUntil.current || action === 'grab') { t = setTimeout(fly, 1500); return; }
      setPos((p) => {
        // alternate: roam somewhere, then sometimes come home to rest
        // pick a new random spot far enough from the current one; only rarely rest at home
        let spot = pickSpot(), tries = 0;
        while (Math.hypot(spot.x - p.x, spot.y - p.y) < 260 && tries++ < 8) spot = pickSpot();
        const next = !p.home && Math.random() < 0.1 ? { x: 0, y: 0, home: true } : { ...spot, home: false };
        // do a random trick after landing
        setTimeout(() => { if (!dragged.current && trickRef.current) trickRef.current(); }, 2300 + Math.random() * 800);
        setDir(next.x < p.x ? -1 : 1);
        return next;
      });
      t = setTimeout(fly, 60000);
    };
    t = setTimeout(fly, 60000);
    return () => clearTimeout(t);
  }, [open, action]);

  /* ── Drag & play ── */
  const GRAB = ['Hey! Put me down!', 'Whoa, easy!', 'Bzzzt! Where are we going?', 'I can fly, you know.'];
  const LAND = ['Wheee!', 'Again! Again!', 'Zero Trust, zero drama.', 'Nice throw!', 'Secured. Automated. Handled.'];
  const pick = (a) => a[Math.floor(Math.random() * a.length)];
  const onDragStart = () => { flight.current.forEach((c) => c.stop()); document.body.style.userSelect = 'none'; dragged.current = true; setOpen(false); setAction('grab'); say(pick(GRAB), 2500); };
  const onDrag = (_, info) => { if (Math.abs(info.velocity.x) > 40) setDir(info.velocity.x < 0 ? -1 : 1); };
  const onDragEnd = (_, info) => {
    document.body.style.userSelect = '';
    const fast = Math.hypot(info.velocity.x, info.velocity.y) > 900;
    setAction(fast ? 'flip' : 'spin'); say(fast ? 'Wheee!' : pick(LAND));
    pausedUntil.current = Date.now() + 9000;
    setTimeout(() => {
      setPos({ x: mx.get(), y: my.get(), home: Math.abs(mx.get()) < 20 && Math.abs(my.get()) < 20 });
      setAction(null); setDir(0);
    }, fast ? 1100 : 900);
    setTimeout(() => { dragged.current = false; }, 50);
  };
  const emote = (name, line, ms = 1300) => { setAction(name); if (line) say(line); clearTimeout(emote.t); emote.t = setTimeout(() => setAction(null), ms); };
  const HELLO = ['Hi there!', 'Need a hand?', 'Click me for a tour!', 'Psst, try dragging me.', 'Bzz bzz!'];
  const TRICKS = ['hop', 'wave', 'roll', 'nod', 'peek', 'shake', 'dance', 'kick', 'loop', 'spin', 'happy'];
  trickRef.current = () => { if (open || action) return; emote(pick(TRICKS), null, 1400); };
  const onHoverStart = () => { if (!dragged.current && !action) emote(Math.random() < 0.5 ? 'hop' : 'wave', pick(HELLO), 900); };
  const onDouble = () => { setAction('flip'); say(pick(LAND)); setTimeout(() => setAction(null), 1100); };
  const vw = typeof window !== 'undefined' ? window.innerWidth : 1200, vh = typeof window !== 'undefined' ? window.innerHeight : 800;
  // depth: higher on screen = further away = smaller
  const depth = typeof window !== 'undefined' ? Math.max(0.72, 1 + pos.y / (window.innerHeight * 1.6)) : 1;

  const body = useMemo(() => {
    if (tourStep) return { title: tourStep.title, text: tourStep.text };
    if (intro) return { title: "Hi, I'm Hex", text: "Welcome to Unified Hive. Build, Automate, Secure, Manage: all in one hive. Want a one-minute tour of the site?" };
    return tip ? { title: `${ch.name} says`, text: tip.text } : { title: `${ch.name} here`, text: 'Want a quick tour of the site?' };
  }, [tourStep, intro, tip, ch.name]);

  if (['/login', '/signup', '/dashboard'].includes(path)) return null;

  return (
    <div className="fixed top-[84px] left-3 md:left-5 z-[1200] flex flex-row-reverse items-start gap-1 pointer-events-none" aria-live="polite">
      <AnimatePresence>
        {open && (
          <motion.div
            key={`${who}-${step}-${path}`}
            initial={{ opacity: 0, y: 12, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.97 }}
            transition={{ duration: 0.22 }}
            className="pointer-events-auto mt-6 w-[min(300px,calc(100vw-130px))] rounded-2xl border border-[#FFD700]/30 bg-[#121519]/95 backdrop-blur p-4 text-white shadow-2xl"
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

      {/* Full-body character: roams the page with a 3D tilt, rests at home when talking */}
      <motion.div
        className="pointer-events-auto relative shrink-0"
        style={{ perspective: 600, x: mx, y: my, touchAction: 'none' }}
        animate={{ scale: action === 'grab' ? 1.12 : depth }}
        drag
        dragMomentum
        dragElastic={0.15}
        dragTransition={{ power: 0.25, timeConstant: 220 }}
        dragConstraints={{ left: -10, right: vw - 150, top: -60, bottom: vh - 260 }}
        onDragStart={onDragStart}
        onDrag={onDrag}
        onDragEnd={onDragEnd}
        onDoubleClick={onDouble}
        whileDrag={{ cursor: 'grabbing' }}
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
            onClick={() => { if (dragged.current) return; setMuted(false); store.set('uh_guide_muted', '0'); setOpen((o) => !o); emote(['happy', 'nod', 'spin'][Math.floor(Math.random() * 3)], null, 1200); }}
            onHoverStart={onHoverStart}
            initial={{ x: 160, y: -60, rotateY: -60, opacity: 0 }}
            animate={{ x: 0, y: 0, rotateY: 0, opacity: 1 }}
            exit={{ x: 160, y: -80, rotateY: 60, opacity: 0 }}
            transition={{ type: 'spring', stiffness: 70, damping: 14 }}
            className="relative cursor-grab bg-transparent focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FFD700] rounded-2xl"
            style={{ transformStyle: 'preserve-3d' }}
            aria-label={open ? `Hide ${ch.name}` : `Talk to ${ch.name}, your guide (you can drag me)`}
            title="Click to talk, drag to play, double-click for a trick"
          >
            {/* banking/turning toward the direction of flight */}
            <motion.div
              animate={{ rotateZ: dir * 7 }}
              transition={{ type: 'spring', stiffness: 60, damping: 12 }}
              style={{ transformStyle: 'preserve-3d' }}
            >
              {/* idle hover + gentle 3D sway */}
              <motion.div
                animate={{ y: [0, -10, 0, -6, 0] }}
                transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
                whileHover={{ scale: 1.1, rotateY: -18 }}
                style={{ transformStyle: 'preserve-3d' }}
              >
                <Bee3D
                  who={who}
                  turn={dir}
                  action={action}
                  size={typeof window !== 'undefined' && window.innerWidth < 768 ? 96 : 124}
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
          animate={{ scaleX: [1, 0.8, 1, 0.85, 1], opacity: pos.home ? [0.35, 0.2, 0.35, 0.22, 0.35] : 0 }}
          transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute -bottom-2 left-1/2 h-2 w-14 -translate-x-1/2 rounded-full bg-black/40 blur-[3px]"
        />
      </motion.div>
    </div>
  );
};

export default HiveGuide;
