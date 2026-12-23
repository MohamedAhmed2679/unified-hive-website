import React, { useEffect, useMemo, useRef, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence, useMotionValue, useDragControls } from 'framer-motion';
import { X, ArrowRight, ArrowLeft, Map, Link2, Check } from 'lucide-react';
import Bee3D from '@/components/Bee3D';
import { openTeamChat, teamStatus } from '@/components/HexChat';

const WHATSAPP = 'https://wa.me/201011019117';
const WhatsAppIcon = () => <svg viewBox="0 0 24 24" fill="currentColor" className="h-6 w-6" aria-hidden="true"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" /></svg>;

// One way to reach us: a button, or a link when `href` is set
const Option = ({ disc, icon, name, sub, count, lead, href, onClick }) => {
  const Tag = href ? 'a' : 'button';
  return (
    <Tag {...(href ? { href, target: '_blank', rel: 'noopener noreferrer' } : { type: 'button' })} onClick={onClick}
      className={`group flex w-full items-center gap-3 rounded-xl border p-2.5 text-left transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#06B6D4] ${lead ? 'border-[#FFD700] bg-[#FFD700]/15 hover:bg-[#FFD700]/30' : 'border-black/10 hover:border-[#FFD700] hover:bg-[#FFD700]/10 dark:border-white/10'}`}>
      <span className={`flex h-11 w-11 shrink-0 items-center justify-center overflow-hidden rounded-full ${disc}`}>{icon}</span>
      <span className="min-w-0 flex-1"><span className="block text-[15px] font-bold leading-tight">{name}</span><span className="mt-0.5 block text-[13px] leading-snug text-muted-foreground">{sub}</span></span>
      {count ? <span className="rounded-full bg-red-600 px-2 py-0.5 text-xs font-bold text-white">{count}</span> : <ArrowRight size={16} className="shrink-0 text-muted-foreground transition-transform group-hover:translate-x-0.5" aria-hidden="true" />}
    </Tag>
  );
};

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
  '/': { text: 'Want a quick tour of the site? It takes about a minute.' },
  '/solutions': { text: 'Not sure which service fits? Book a free consultation and we will tell you honestly.' },
  '/global-help-desk': { text: 'Zero Trust, zero drama. Your people get help in their own time zone.' },
  '/approach': { text: 'Every automation we build is secure by design and monitored after go-live.' },
  '/products': { text: 'Click any product to open it live.' },
  '/outcomes': { text: 'Every client listed here is real. Ask us for a reference.' },
  '/support': { text: 'Pick a priority on the ticket so we can respond in the right time frame.' },
  '/about': { text: "Buzz and I are the hive's mascots. The real team is just as friendly." },
  '/book-demo': { text: 'Pick a time that suits you; the consultation is free.' },
  '/contact': { text: 'Prefer email? info@unifiedhive.com reaches the whole team.' },
  '/trust-center': { text: 'Security is my favourite subject. Everything here is how we protect your data.' },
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

  const [auto, setAuto] = useState(false); // opened by itself, so show the page tip rather than the plain menu
  const [unread, setUnread] = useState('');
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const h = (e) => setUnread(e.detail || '');
    window.addEventListener('uh:team-unread', h);
    return () => window.removeEventListener('uh:team-unread', h);
  }, []);
  // Is someone from the team online right now? Asked each time the menu opens.
  const [team, setTeam] = useState(null); // 'online' | 'away' | 'closed' | null (not known)
  useEffect(() => {
    if (!open || step !== null) return undefined;
    let live = true;
    teamStatus().then((v) => live && setTeam(v));
    return () => { live = false; };
  }, [open, step]);
  const teamLine = unread ? 'You have a new reply' : {
    online: <span className="inline-flex items-center gap-1.5"><span className="h-2 w-2 rounded-full bg-green-500" />Online now</span>,
    away: 'Leave us a message',
    closed: 'Closed now, email us',
  }[team] || 'Talk to a person';

  const askBuzz = () => { store.set('uh_tour_offered', '1'); setOpen(false); window.dispatchEvent(new Event('uh:open-ai')); };
  const askTeam = () => { store.set('uh_tour_offered', '1'); setOpen(false); if (!openTeamChat()) navigate('/contact'); };
  const copyLink = async () => { try { await navigator.clipboard.writeText(window.location.href); setCopied(true); setTimeout(() => setCopied(false), 1800); } catch { /* clipboard blocked */ } };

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
      if (path === '/' && !store.get('uh_tour_offered')) { setAuto(true); setOpen(true); return; }
      if (TIPS[path] && !seen) { setAuto(true); setOpen(true); store.sset(`uh_tip_${path}`, '1'); }
    };
    // Waits until the visitor has started reading further down
    const onScroll = () => { if (window.scrollY > window.innerHeight * 0.6) { window.removeEventListener('scroll', onScroll); t = setTimeout(tryOpen, 600); } };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => { clearTimeout(t); window.removeEventListener('scroll', onScroll); };
  }, [path, step, muted]);

  const tourStep = step !== null ? TOUR[step] : null;
  const intro = path === '/' && step === null && !store.get('uh_tour_offered');
  const tip = TIPS[path];
  const who = tourStep ? tourStep.who : 'hex'; // Buzz only takes over for his own steps of the tour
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

  /* ── Position: Hex starts at the bottom right and only moves when a visitor drags him.
     A dragged spot lasts for the visit; the next visit starts at the bottom right again. ── */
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
    try { const [x, y] = JSON.parse(store.sget('uh_guide_pos') || '[0,0]'); mx.set(Number(x) || 0); my.set(Number(y) || 0); } catch { /* ignore */ }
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
    store.sset('uh_guide_pos', JSON.stringify([Math.round(mx.get()), Math.round(my.get())]));
    setTimeout(() => setAction(null), 900);
    setTimeout(() => { dragged.current = false; }, 50);
  };
  const emote = (name, line, ms = 1300) => { setAction(name); if (line) say(line); clearTimeout(emote.t); emote.t = setTimeout(() => setAction(null), ms); };
  const HELLO = ['Hi there!', 'Need a hand?', 'Ask me anything!', 'Psst, try dragging me.', 'Bzz bzz!'];
  const onHoverStart = () => { if (!dragged.current && !action) emote(Math.random() < 0.5 ? 'hop' : 'wave', pick(HELLO), 900); };
  const onDouble = () => { setAction('flip'); say(pick(LAND)); setTimeout(() => setAction(null), 1100); };
  const body = useMemo(() => {
    if (tourStep) return { title: tourStep.title, text: tourStep.text };
    if (auto && intro) return { title: "Hi, I'm Hex", sub: 'Welcome to Unified Hive', text: 'Ask us anything, or let me show you around.' };
    if (auto && tip) return { title: `${ch.name} says`, sub: 'Unified Hive', text: tip.text };
    return { title: `Hi, I'm ${ch.name}`, sub: 'How can we help today?', text: '' };
  }, [tourStep, intro, tip, ch.name, auto]);

  // Phones: small enough not to cover the text. On pages with step slides it becomes a round button.
  const phone = typeof window !== 'undefined' && window.innerWidth < 768;
  const round = phone && step === null && /^\/(blog|solutions|approach)(\/|$)/.test(path);
  const px = phone ? 60 : 104;
  return (
    <motion.div
      ref={box}
      className="pointer-events-none fixed bottom-4 right-3 z-[1200] md:bottom-6 md:right-6"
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
            className={`pointer-events-auto absolute w-[min(340px,calc(100vw-96px))] ${side.left ? 'right-full mr-2' : 'left-full ml-2'} ${side.up ? 'bottom-0' : 'top-0'} overflow-hidden rounded-2xl border border-black/10 bg-white text-foreground shadow-2xl dark:border-white/15 dark:bg-[#15191E]`}
            role="dialog"
            aria-label={`${ch.name}, your guide`}
          >
            <div className="flex items-center gap-3 bg-gradient-to-r from-[#001F3F] to-[#003366] p-3.5 text-white">
              <img src={ch.sm} alt="" width="44" height="44" className="h-11 w-11 shrink-0 rounded-full border-2 border-[#FFD700] bg-[#0B4A85] object-cover" />
              <div className="min-w-0 flex-1">
                <p className="font-heading text-base font-bold leading-snug">{body.title}</p>
                <p className="mt-0.5 text-[13px] text-white/75">{step !== null ? `${ch.name}, stop ${step + 1} of ${TOUR.length}` : body.sub}</p>
              </div>
              <button type="button" onClick={close} className="-mr-1 shrink-0 self-start rounded-md p-1.5 text-white/70 hover:bg-white/15 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFD700]" aria-label="Close menu"><X size={18} /></button>
            </div>
            <div className="p-3.5">
            {body.text && <p className="mb-3 text-sm leading-relaxed text-muted-foreground">{body.text}</p>}

            {step !== null ? (
              <div className="flex items-center justify-between gap-2">
                <button onClick={() => go(step - 1)} disabled={step === 0} className="inline-flex items-center gap-1 rounded-lg px-2.5 py-1.5 text-xs font-semibold text-muted-foreground hover:bg-black/5 dark:hover:bg-white/10 disabled:opacity-30"><ArrowLeft size={14} />Back</button>
                <div className="flex gap-1">{TOUR.map((_, i) => <span key={i} className={`h-1.5 w-1.5 rounded-full ${i === step ? 'bg-[#FFD700]' : 'bg-black/15 dark:bg-white/20'}`} />)}</div>
                <button onClick={() => go(step + 1)} className="inline-flex items-center gap-1 rounded-lg bg-[#FFD700] px-3 py-1.5 text-xs font-bold text-[#0C0E11] hover:bg-[#F0C800]">{step === TOUR.length - 1 ? 'Finish' : 'Next'}<ArrowRight size={14} /></button>
              </div>
            ) : (
              <>
                <div className="space-y-2">
                  <Option lead disc="bg-[#0C0E11]" icon={<img src="/characters/buzz-sm.webp" alt="" width="44" height="44" className="h-full w-full object-cover" />} name="Ask Buzz, our AI" sub="Instant answers, 24/7" onClick={askBuzz} />
                  <Option disc="bg-[#0B4A85]" icon={<img src="/characters/hex-sm.webp" alt="" width="44" height="44" className="h-full w-full object-cover" />} name="Chat with our team" sub={teamLine} count={unread} onClick={askTeam} />
                  <Option disc="bg-[#25D366] text-white" icon={<WhatsAppIcon />} name="WhatsApp" sub="Answers within 24 hours" href={WHATSAPP} onClick={() => setOpen(false)} />
                </div>
                <div className="mt-3 grid grid-cols-2 gap-2 text-[13px] font-semibold">
                  <button type="button" onClick={startTour} className="inline-flex items-center justify-center gap-1.5 rounded-lg bg-black/5 px-2 py-2.5 hover:bg-black/10 dark:bg-white/[0.07] dark:hover:bg-white/[0.13]"><Map size={15} aria-hidden="true" />Take the tour</button>
                  <button type="button" onClick={copyLink} className="inline-flex items-center justify-center gap-1.5 rounded-lg bg-black/5 px-2 py-2.5 hover:bg-black/10 dark:bg-white/[0.07] dark:hover:bg-white/[0.13]">{copied ? <Check size={15} aria-hidden="true" /> : <Link2 size={15} aria-hidden="true" />}{copied ? 'Link copied' : 'Share page'}</button>
                </div>
                {auto && <button type="button" onClick={mute} className="mx-auto mt-2 block px-2 py-1 text-xs text-muted-foreground hover:underline">Don't open by itself again</button>}
              </>
            )}
            </div>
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
            onClick={() => { if (dragged.current) return; settle(); setAuto(false); setOpen((o) => !o); emote(['happy', 'nod', 'spin'][Math.floor(Math.random() * 3)], null, 1200); }}
            onHoverStart={onHoverStart}
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.8, opacity: 0 }}
            transition={{ type: 'spring', stiffness: 70, damping: 14 }}
            className="relative cursor-grab bg-transparent focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FFD700] rounded-2xl"
            style={{ transformStyle: 'preserve-3d' }}
            aria-label={open ? 'Close help menu' : `Get help: ask our AI, chat with our team or take a tour${unread ? `. ${unread} unread` : ''}`}
            aria-expanded={open}
            title="Click for help, drag to move me"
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
                {round ? <img src={ch.sm} alt="" draggable="false" width="56" height="56" className="h-14 w-14 rounded-full border-2 border-[#FFD700]/70 bg-[#121519] object-cover shadow-xl select-none" /> : (
                <Bee3D
                  who={who}
                  turn={dir}
                  action={action}
                  size={px}
                  fallback={<img src={ch.img} alt="" draggable="false" className="absolute inset-0 h-full w-full object-contain select-none" />}
                  className="drop-shadow-[0_14px_14px_rgba(0,0,0,0.3)]"
                />
                )}

              </motion.div>
            </motion.div>
            {unread && !open && <span className="absolute -right-1 top-0 flex h-6 min-w-6 items-center justify-center rounded-full border-2 border-white bg-red-600 px-1 text-xs font-bold text-white">{unread}</span>}
          </motion.button>
        </AnimatePresence>
        {/* a plain label, so it's clear the character is the way to reach us */}
        {!open && !round && <span aria-hidden="true" className="pointer-events-none absolute -bottom-3 left-1/2 z-10 -translate-x-1/2 whitespace-nowrap rounded-full bg-[#FFD700] px-3 py-0.5 text-xs font-bold text-[#0C0E11] shadow-md">{phone ? 'Help' : 'Need help?'}</span>}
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
