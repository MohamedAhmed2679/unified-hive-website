import React, { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { SHOT_ALT as PORTAL_ALT } from '@/content/seo/portalShots';
import { CM_ALT } from '@/content/seo/cmShots';

const SHOT_ALT = { ...PORTAL_ALT, ...CM_ALT };

/* A real portal screen that pans and zooms to the item to click. Hex and the arrow point at it.
 * shots: one entry per row, [picture, x, y, width, note] in a 1280x800 picture, or null. */
const IW = 1280, IH = 800, HEX = 104;
const src = (id) => `/portal/${id}.webp`;

const PortalBoard = ({ rows, shots, active, onPick, still, guide }) => {
  const box = useRef(null);
  const [size, setSize] = useState({ w: 560, h: 360 });
  useLayoutEffect(() => {
    const el = box.current; if (!el) return undefined;
    const read = () => setSize({ w: el.clientWidth, h: el.clientHeight });
    read();
    const ro = new ResizeObserver(read); ro.observe(el);
    return () => ro.disconnect();
  }, []);
  // load the other screens of this step early, so the change is smooth
  useEffect(() => { [...new Set(shots.filter(Boolean).map((s) => s[0]))].forEach((id) => { const i = new Image(); i.src = src(id); }); }, [shots]);

  const spot = shots[active];
  // no spot for this item: stay on the last screen shown (or the first one coming)
  const near = spot || shots.slice(0, active).reverse().find(Boolean) || shots.find(Boolean);
  const { w: W, h: H } = size;
  const [id, x, y, w, note] = near;
  const z = Math.max(H / IH, Math.min(1.05, Math.max(0.72, W / 640)));
  const wide = w * z > W * 0.5;
  const tx = Math.min(0, Math.max(W - IW * z, W * (wide ? 0.5 : 0.4) - x * z));
  const ty = Math.min(0, Math.max(H - IH * z, H * 0.45 - y * z));
  const sx = x * z + tx, sy = y * z + ty, half = (w * z) / 2 + 5, tall = 34 * z + 4;
  const right = W - (sx + half) >= HEX, left = sx - half >= HEX;
  const side = right ? 'right' : left ? 'left' : 'below';
  const gx = side === 'right' ? sx + half + 4 : side === 'left' ? sx - half - HEX : Math.max(0, Math.min(W - 78, sx - 39));
  const gy = side === 'below' ? sy + tall / 2 + 2 : Math.max(0, Math.min(H - 84, sy - 42));
  const nudge = sy - (gy + 42); // keep the arrow level with the item when Hex is near an edge
  const spring = still ? { duration: 0 } : { type: 'spring', stiffness: 80, damping: 17 };
  const arrow = (
    <motion.svg width="34" height="26" viewBox="0 0 34 26" className="shrink-0 drop-shadow-[0_2px_3px_rgba(0,0,0,.6)]" style={{ rotate: side === 'left' ? 180 : side === 'below' ? 90 : 0, y: side === 'below' ? 0 : nudge }} animate={still ? {} : side === 'below' ? { y: [0, -6, 0] } : { x: side === 'left' ? [0, 7, 0] : [0, -7, 0] }} transition={{ duration: 0.9, repeat: Infinity, ease: 'easeInOut' }}>
      <path d="M32 13H7M15 4 5 13l10 9" fill="none" stroke="#0C0E11" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M32 13H7M15 4 5 13l10 9" fill="none" stroke="#FFD700" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" />
    </motion.svg>
  );
  const hex = <motion.img src={`/characters/${guide}.webp`} alt="" draggable="false" className="h-[74px] w-[66px] shrink-0 object-contain drop-shadow-[0_6px_8px_rgba(0,0,0,.55)]" animate={still ? {} : { y: [0, -4, 0], rotate: [-3, 3, -3] }} transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }} />;

  return (
    <div className="overflow-hidden rounded-2xl border border-white/10 bg-[#121519] shadow-2xl">
      <div className="flex items-center gap-1.5 border-b border-white/10 bg-white/[0.04] px-4 py-2.5">
        <span className="h-2.5 w-2.5 rounded-full bg-[#FF5F57]" aria-hidden="true" /><span className="h-2.5 w-2.5 rounded-full bg-[#FEBC2E]" aria-hidden="true" /><span className="h-2.5 w-2.5 rounded-full bg-[#28C840]" aria-hidden="true" />
        <span className="ml-2 truncate text-xs text-white/70">{SHOT_ALT[id]}</span>
      </div>
      <div ref={box} className="relative h-[340px] overflow-hidden bg-[#f3f3f3] sm:h-[380px]">
        <AnimatePresence initial={false}>
          <motion.div key={id} className="absolute left-0 top-0 origin-top-left" style={{ width: IW, height: IH }} initial={still ? { opacity: 1, x: tx, y: ty, scale: z } : { opacity: 0, x: 0, y: 0, scale: Math.max(W / IW, H / IH) }} animate={{ opacity: 1, x: tx, y: ty, scale: z }} exit={{ opacity: 0, transition: { duration: still ? 0 : 0.25 } }} transition={{ ...spring, opacity: { duration: still ? 0 : 0.25 } }}>
            <img src={src(id)} width={IW} height={IH} alt={SHOT_ALT[id]} loading="lazy" draggable="false" className="block h-full w-full max-w-none" />
          </motion.div>
        </AnimatePresence>
        {spot ? (
          <>
            <motion.div aria-hidden="true" className="pointer-events-none absolute left-0 top-0 rounded-lg border-[3px] border-[#FFD700]" style={{ boxShadow: '0 0 0 2px #0C0E11, 0 0 0 1600px rgba(12,14,17,.26)' }} initial={false} animate={{ x: sx - half, y: sy - tall / 2, width: half * 2, height: tall }} transition={spring} />
            {!still && <motion.div key={`p${active}`} aria-hidden="true" className="pointer-events-none absolute rounded-lg border-2 border-[#FFD700]" style={{ left: sx - half, top: sy - tall / 2, width: half * 2, height: tall }} initial={{ opacity: 0, scale: 1 }} animate={{ opacity: [0, 1, 0], scale: [1, 1.05, 1.35] }} transition={{ duration: 0.9, delay: 0.5 }} />}
            <motion.div aria-hidden="true" className={`pointer-events-none absolute left-0 top-0 flex items-center ${side === 'left' ? 'flex-row-reverse' : side === 'below' ? 'flex-col' : ''}`} initial={false} animate={{ x: gx, y: gy }} transition={spring}>{arrow}{hex}</motion.div>
          </>
        ) : (
          <motion.div key={`t${active}`} className="absolute inset-0 flex items-center justify-center bg-[#0C0E11]/70 p-5" initial={still ? false : { opacity: 0 }} animate={{ opacity: 1 }}>
            <div className="flex max-w-[92%] items-center gap-3 rounded-2xl border border-[#FFD700] bg-[#121519] py-3 pl-3 pr-5 shadow-2xl">{hex}<p className="min-w-0 break-words text-base font-semibold text-white"><span className="block text-xs font-bold uppercase tracking-wider text-[#FFD700]">{active === 0 ? 'Start at' : 'Then'}</span>{rows[active]}</p></div>
          </motion.div>
        )}
      </div>
      <div className="border-t border-white/10 px-3 py-3 sm:px-4">
        <p className="flex min-h-[2.75rem] items-center gap-2.5 text-sm font-semibold leading-snug text-white" aria-live="polite">
          <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-[#FFD700] text-xs font-bold text-[#0C0E11]">{active + 1}</span>
          <span className="line-clamp-3 min-w-0 break-words">{rows[active]}{spot && note && <span className="block text-xs font-normal text-white/75">{note}</span>}</span>
        </p>
        <div className="mt-1 flex">
          {rows.map((r, k) => (
            <button key={k} type="button" onClick={() => onPick(k)} title={r} aria-label={`Show ${r}`} aria-current={k === active ? 'step' : undefined} className="group flex-1 px-0.5 py-2.5"><span className={`block h-1.5 rounded-full ${k === active ? 'bg-[#FFD700]' : k < active ? 'bg-[#06B6D4]' : 'bg-white/20 group-hover:bg-white/40'}`} /></button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default PortalBoard;
