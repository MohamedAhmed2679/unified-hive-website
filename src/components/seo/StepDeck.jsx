import React, { useEffect, useLayoutEffect, useRef, useState, useCallback } from 'react';
import { motion, AnimatePresence, useInView, useReducedMotion } from 'framer-motion';
import { ArrowLeft, ArrowRight, Play, Pause, Check, List, Presentation, RotateCcw } from 'lucide-react';
import PortalBoard from './PortalBoard';
import TerminalBoard, { isCommand } from './TerminalBoard';
import { PATH_SHOTS } from '@/content/seo/portalShots';
import { CM_SHOTS } from '@/content/seo/cmShots';

const drawn = (x) => x.shots?.some((s) => s && s[0].startsWith('cm-'));

/*
 * Steps as slides. Hex flies from item to item with an arrow, showing where to click.
 * A step is a string ("Action. Go to A → B → C. Detail.") or { title, detail }.
 */
export function parseStep(s) {
  if (typeof s !== 'string') return { title: s.title, detail: s.detail || '', path: [] };
  const m = s.match(/^(.*?)\. Go to (.+?)\.(?:\s+(.*))?$/);
  if (!m) return { title: s, detail: '', path: [] };
  return { title: m[1], path: m[2].split(' → ').map((x) => x.trim()).filter(Boolean), detail: m[3] || '', shots: CM_SHOTS[m[2]] || PATH_SHOTS[m[2]] };
}

const plain = (t) => t.replace(/\[([^\]]+)\]\([^)]+\)/g, '$1');
const SEG_MS = 1150;
const SHOT_MS = 2100; // a portal picture needs longer to look at

/* The list on the right: rows, plus the guide and arrow that move to the active row. */
const Board = ({ rows, active, label, onPick, still, guide }) => {
  const box = useRef(null);
  const refs = useRef([]);
  const [geo, setGeo] = useState({ y: 0, at: 40 });
  const measure = useCallback(() => {
    const el = refs.current[active]; const b = box.current;
    if (!el || !b) return;
    const total = b.firstChild.scrollHeight, view = b.clientHeight;
    const mid = el.offsetTop + el.offsetHeight / 2;
    const y = Math.max(0, Math.min(total - view, mid - view / 2));
    setGeo({ y: -y, at: mid - y });
  }, [active]);
  useLayoutEffect(() => { measure(); }, [measure, rows]);
  useEffect(() => { window.addEventListener('resize', measure); return () => window.removeEventListener('resize', measure); }, [measure]);
  const spring = still ? { duration: 0 } : { type: 'spring', stiffness: 90, damping: 15 };
  return (
    <div className="overflow-hidden rounded-2xl border border-white/10 bg-[#121519] shadow-2xl">
      <div className="flex items-center gap-1.5 border-b border-white/10 bg-white/[0.04] px-4 py-2.5">
        <span className="h-2.5 w-2.5 rounded-full bg-[#FF5F57]" aria-hidden="true" /><span className="h-2.5 w-2.5 rounded-full bg-[#FEBC2E]" aria-hidden="true" /><span className="h-2.5 w-2.5 rounded-full bg-[#28C840]" aria-hidden="true" />
        <span className="ml-2 truncate text-xs text-white/60">{label}</span>
      </div>
      <div ref={box} className="relative h-[330px] overflow-hidden">
        <motion.div className="py-4 pl-4 pr-[104px] sm:pr-[128px]" animate={{ y: geo.y }} transition={spring}>
          {rows.map((r, k) => {
            const on = k === active, done = k < active;
            return (
              <button
                key={k} type="button" ref={(el) => { refs.current[k] = el; }} onClick={() => onPick(k)} aria-current={on ? 'step' : undefined}
                className={`relative mb-2 flex w-full items-start gap-2.5 rounded-xl border px-3 py-2.5 text-left text-sm leading-snug transition-all duration-300 ${on ? 'border-[#FFD700] bg-[#FFD700]/15 font-semibold text-white shadow-[0_0_24px_rgba(255,215,0,.25)]' : done ? 'border-white/10 bg-white/[0.04] text-white/80' : 'border-white/[0.06] text-white/60 hover:text-white'}`}
              >
                {on && !still && <motion.span key={`r${active}`} aria-hidden="true" className="absolute inset-0 rounded-xl border-2 border-[#FFD700]" initial={{ opacity: 0.9, scale: 1 }} animate={{ opacity: 0, scale: 1.08 }} transition={{ duration: 0.8, delay: 0.35 }} />}
                <span className={`mt-px grid h-5 w-5 shrink-0 place-items-center rounded-full text-[11px] font-bold ${on ? 'bg-[#FFD700] text-[#0C0E11]' : done ? 'bg-[#06B6D4]/25 text-[#22D3EE]' : 'bg-white/10 text-white/70'}`}>{done ? <Check size={12} aria-hidden="true" /> : k + 1}</span>
                <span className="min-w-0 break-words">{r}</span>
              </button>
            );
          })}
        </motion.div>
        <motion.div className="pointer-events-none absolute right-1 top-0 flex items-center sm:right-2" aria-hidden="true" animate={{ y: geo.at - 42 }} initial={false} transition={spring}>
          <motion.svg width="34" height="26" viewBox="0 0 34 26" animate={still ? {} : { x: [0, -7, 0] }} transition={{ duration: 0.9, repeat: Infinity, ease: 'easeInOut' }}>
            <path d="M32 13H7M15 4 5 13l10 9" fill="none" stroke="#FFD700" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" />
          </motion.svg>
          <motion.img src={`/characters/${guide}.webp`} alt="" draggable="false" className="h-[76px] w-[62px] object-contain drop-shadow-[0_8px_10px_rgba(0,0,0,.6)] sm:h-[84px] sm:w-[78px]" animate={still ? {} : { y: [0, -5, 0], rotate: [-3, 3, -3] }} transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }} />
        </motion.div>
      </div>
    </div>
  );
};

const StepDeck = ({ steps, renderText = (t) => t, guide = 'hex', title = 'Steps' }) => {
  const list = React.useMemo(() => steps.map(parseStep), [steps]);
  const hasPaths = list.some((s) => s.path.length);
  const hasDetail = hasPaths || list.some((s) => s.detail);
  const still = useReducedMotion();
  const root = useRef(null);
  const inView = useInView(root, { amount: 0.35 });
  const [i, setI] = useState(0);
  const [seg, setSeg] = useState(0);
  const [dir, setDir] = useState(1);
  const [playing, setPlaying] = useState(false);
  const [asList, setAsList] = useState(false);
  const held = useRef(false); // the visitor picked a row, so stop moving the arrow for them
  const s = list[i];
  const rows = hasPaths ? (s.path.length ? s.path : [s.title]) : list.map((x) => plain(x.title));
  const active = hasPaths ? Math.min(seg, rows.length - 1) : i;
  const last = i === list.length - 1;
  const segDone = !hasPaths || active === rows.length - 1;

  const go = useCallback((n, stop = true) => {
    if (n < 0 || n >= list.length) return;
    if (stop) setPlaying(false);
    held.current = false; setDir(n > i ? 1 : -1); setI(n); setSeg(0);
  }, [i, list.length]);

  useEffect(() => {
    if (!inView || asList || !hasPaths || segDone || held.current) return undefined;
    if (still) { setSeg(rows.length - 1); return undefined; }
    const t = setTimeout(() => setSeg((x) => x + 1), s.shots || isCommand(rows[seg]) ? SHOT_MS : SEG_MS);
    return () => clearTimeout(t);
  }, [inView, asList, hasPaths, segDone, seg, i, still, rows.length, s]);

  useEffect(() => {
    if (!playing || !inView || !segDone) return undefined;
    const words = `${s.title} ${s.detail}`.split(/\s+/).length;
    const t = setTimeout(() => { if (last) setPlaying(false); else go(i + 1, false); }, Math.max(2800, words * 230));
    return () => clearTimeout(t);
  }, [playing, inView, segDone, last, i, go, s]);

  const pick = (k) => { if (hasPaths) { held.current = true; setPlaying(false); setSeg(k); } else go(k); };
  const onKey = (e) => {
    if (e.key === 'ArrowRight') { e.preventDefault(); go(i + 1); }
    if (e.key === 'ArrowLeft') { e.preventDefault(); go(i - 1); }
  };
  const play = () => { if (last && !playing) { go(0, false); } setPlaying((p) => !p); };

  return (
    <div ref={root} className="lg:-mx-16">
      <div className="mb-3 flex justify-end">
        <button type="button" onClick={() => { setAsList((v) => !v); setPlaying(false); }} className="inline-flex items-center gap-2 rounded-full border border-border px-3 py-1.5 text-xs font-semibold text-foreground hover:border-[#FFD700]">
          {asList ? <><Presentation size={14} aria-hidden="true" />Show as slides</> : <><List size={14} aria-hidden="true" />Show all steps as a list</>}
        </button>
      </div>
      <ol className={asList ? 'list-decimal space-y-2 pl-6 lg:mx-16' : 'hidden'}>
        {list.map((x, k) => <li key={k}><strong>{renderText(x.title)}</strong>{x.path.length > 0 && <span className="block text-foreground/80">{x.path.join(' → ')}</span>}{x.detail && <span className="block text-muted-foreground">{renderText(x.detail)}</span>}</li>)}
      </ol>
      {!asList && (
        <section className="dark relative overflow-hidden rounded-3xl bg-[#0C0E11] p-4 text-white shadow-2xl focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FFD700] sm:p-7" aria-roledescription="carousel" aria-label={title} tabIndex={0} onKeyDown={onKey}>
          <div aria-hidden="true" className="pointer-events-none absolute inset-0" style={{ background: 'radial-gradient(45% 60% at 95% 0%, rgba(255,215,0,.16), transparent 70%), radial-gradient(45% 60% at 0% 100%, rgba(6,182,212,.18), transparent 70%)' }} />
          <div className="relative mb-5 flex gap-1.5">
            {list.map((_, k) => (
              <button key={k} type="button" onClick={() => go(k)} aria-label={`Go to step ${k + 1}`} aria-current={k === i ? 'step' : undefined} className="group flex-1 py-2">
                <span className="block h-1.5 overflow-hidden rounded-full bg-white/15 group-hover:bg-white/30"><motion.span className="block h-full rounded-full bg-[#FFD700]" initial={false} animate={{ width: k < i ? '100%' : k === i ? `${((active + 1) / rows.length) * 100}%` : '0%' }} transition={{ duration: 0.4 }} style={!hasPaths && k === i ? { width: '100%' } : undefined} /></span>
              </button>
            ))}
          </div>
          <div style={{ perspective: 1200 }}>
            <AnimatePresence mode="wait" initial={false} custom={dir}>
              <motion.div
                key={hasDetail ? i : 'one'} custom={dir}
                initial={still ? false : { opacity: 0, x: dir * 90, rotateY: dir * 14 }} animate={{ opacity: 1, x: 0, rotateY: 0 }} exit={still ? { opacity: 0 } : { opacity: 0, x: dir * -90, rotateY: dir * -14 }}
                transition={{ duration: 0.32, ease: 'easeOut' }}
                style={{ touchAction: 'pan-y' }}
                onPanEnd={(_, info) => { if (Math.abs(info.offset.x) < Math.abs(info.offset.y)) return; if (info.offset.x < -70) go(i + 1); else if (info.offset.x > 70) go(i - 1); }}
                className={`deck-slide relative grid items-center gap-6 ${hasDetail ? 'md:grid-cols-[minmax(0,.85fr)_minmax(0,1.15fr)]' : ''}`}
              >
                {hasDetail && (
                  <div className="min-w-0" aria-live="polite">
                    <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#22D3EE]">Step {i + 1} of {list.length}</p>
                    <motion.p initial={still ? false : { opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 }} className="mt-2 break-words font-heading text-2xl font-extrabold leading-tight text-white md:text-[1.7rem]">{renderText(s.title)}</motion.p>
                    {s.detail && <motion.p initial={still ? false : { opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }} className="mt-3 break-words text-base leading-relaxed text-white/80">{renderText(s.detail)}</motion.p>}
                  </div>
                )}
                {s.shots
                  ? <PortalBoard rows={rows} shots={s.shots} active={active} still={still} guide={guide} onPick={pick} />
                  : rows.some(isCommand) ? <TerminalBoard key={i} rows={rows} active={active} still={still} guide={guide} onPick={pick} />
                  : <Board rows={rows} active={active} still={still} guide={guide} label={hasPaths ? 'Follow the arrow' : `Step ${i + 1} of ${list.length}`} onPick={pick} />}
              </motion.div>
            </AnimatePresence>
          </div>
          <div className="relative mt-5 flex items-center justify-between gap-3">
            <button type="button" onClick={() => go(i - 1)} disabled={i === 0} className="inline-flex items-center gap-2 rounded-full border border-white/20 px-4 py-2 text-sm font-semibold text-white hover:bg-white/10 disabled:opacity-30"><ArrowLeft size={16} aria-hidden="true" />Back</button>
            <button type="button" onClick={play} className="inline-flex items-center gap-2 rounded-full px-3 py-2 text-sm font-semibold text-white/80 hover:bg-white/10 hover:text-white">{playing ? <><Pause size={16} aria-hidden="true" />Pause</> : <><Play size={16} aria-hidden="true" />Play<span className="hidden sm:inline"> all steps</span></>}</button>
            {last
              ? <button type="button" onClick={() => go(0)} className="inline-flex items-center gap-2 rounded-full bg-[#FFD700] px-5 py-2 text-sm font-bold text-[#0C0E11] hover:bg-[#F0C800]"><RotateCcw size={16} aria-hidden="true" />Start again</button>
              : <button type="button" onClick={() => go(i + 1)} className="inline-flex items-center gap-2 rounded-full bg-[#FFD700] px-5 py-2 text-sm font-bold text-[#0C0E11] hover:bg-[#F0C800]">Next<ArrowRight size={16} aria-hidden="true" /></button>}
          </div>
        </section>
      )}
      {!asList && list.some(drawn) && <p className="mt-3 text-sm text-muted-foreground">The Configuration Manager pictures are drawings made for this guide, not screenshots.</p>}
      {!asList && list.some((x) => x.shots && !drawn(x)) && <p className="mt-3 text-sm text-muted-foreground">Screens are from our own Microsoft 365 tenant, December 2026, with private details hidden. Microsoft changes its portals often, so yours may look a little different.</p>}
    </div>
  );
};

export default StepDeck;
