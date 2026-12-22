import React, { useEffect, useState, useCallback } from 'react';
import { Link } from 'react-router-dom';
import { X, ChevronLeft, ChevronRight, ArrowRight, ExternalLink } from 'lucide-react';
import SeoHead from '@/components/seo/SeoHead';
import NewsletterSignup from '@/components/NewsletterSignup';
import { SHOWCASES } from '@/content/showcases';

/* Proof-of-concept previews: screenshots of platforms Unified Hive is building, used as the hook. */
const Lightbox = ({ shots, index, onClose, onMove }) => {
  useEffect(() => {
    const k = (e) => { if (e.key === 'Escape') onClose(); if (e.key === 'ArrowRight') onMove(1); if (e.key === 'ArrowLeft') onMove(-1); };
    window.addEventListener('keydown', k); document.body.style.overflow = 'hidden';
    return () => { window.removeEventListener('keydown', k); document.body.style.overflow = ''; };
  }, [onClose, onMove]);
  const s = shots[index];
  return (
    <div className="fixed inset-0 z-[2000] flex flex-col bg-black/90 p-4 md:p-8" role="dialog" aria-modal="true" aria-label={s.caption} onClick={onClose}>
      <div className="flex items-center justify-between text-white" onClick={(e) => e.stopPropagation()}>
        <p className="text-sm text-white/80">{index + 1} / {shots.length} · {s.caption}</p>
        <button onClick={onClose} className="rounded-full p-2 hover:bg-white/10" aria-label="Close"><X size={22} /></button>
      </div>
      <div className="relative flex min-h-0 flex-1 items-center justify-center" onClick={(e) => e.stopPropagation()}>
        <button onClick={() => onMove(-1)} className="absolute left-0 z-10 rounded-full bg-white/10 p-3 text-white hover:bg-white/20" aria-label="Previous screenshot"><ChevronLeft /></button>
        <img src={s.src} alt={s.alt || s.caption} className="max-h-full max-w-full rounded-lg object-contain shadow-2xl" />
        <button onClick={() => onMove(1)} className="absolute right-0 z-10 rounded-full bg-white/10 p-3 text-white hover:bg-white/20" aria-label="Next screenshot"><ChevronRight /></button>
      </div>
    </div>
  );
};

const Showcase = ({ item, flip }) => {
  const [open, setOpen] = useState(null);
  const move = useCallback((d) => setOpen((i) => (i + d + item.shots.length) % item.shots.length), [item.shots.length]);
  const [hero, ...rest] = item.shots;
  return (
    <section id={item.id} className="scroll-mt-28 py-16">
      <div className={`grid items-center gap-10 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] ${flip ? 'lg:[&>*:first-child]:order-2' : ''}`}>
        <div className="min-w-0">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#06B6D4]">{item.kicker}</p>
          <h2 className="mt-3 text-3xl font-extrabold font-heading text-foreground md:text-4xl">{item.name}</h2>
          <p className="mt-2 text-lg font-semibold text-[#B45309] dark:text-[#FFD700]">{item.hook}</p>
          <p className="mt-4 text-muted-foreground">{item.summary}</p>
          <ul className="mt-6 space-y-2">
            {item.features.map((f) => <li key={f} className="flex gap-3 text-sm text-foreground/85"><span className="mt-2 h-1.5 w-1.5 shrink-0 rotate-45 bg-[#FFD700]" aria-hidden="true" />{f}</li>)}
          </ul>
          <div className="mt-6 flex flex-wrap gap-2">{item.stack.map((t) => <span key={t} className="rounded-full border border-border px-3 py-1 text-xs text-muted-foreground">{t}</span>)}</div>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link to="/book-demo" className="inline-flex items-center gap-2 rounded-full bg-[#FFD700] px-6 py-3 text-sm font-bold text-[#0C0E11] hover:bg-[#F0C800]">Ask for a live demo<ArrowRight size={16} aria-hidden="true" /></Link>
            {item.article && <Link to={item.article} className="inline-flex items-center gap-2 rounded-full border border-border px-6 py-3 text-sm font-semibold text-foreground hover:border-[#FFD700]">Read how we built it</Link>}
            {item.url && <a href={item.url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-full border border-border px-6 py-3 text-sm font-semibold text-foreground hover:border-[#FFD700]">{item.urlLabel}<ExternalLink size={14} aria-hidden="true" /></a>}
          </div>
        </div>
        <div className="min-w-0">
          {hero && (
            <button type="button" onClick={() => setOpen(0)} className="group relative block w-full overflow-hidden rounded-2xl border border-border bg-[#0C0E11] shadow-2xl" aria-label={`Open screenshot: ${hero.caption}`}>
              <div className="flex items-center gap-1.5 border-b border-white/10 bg-[#121519] px-4 py-2.5" aria-hidden="true">
                <span className="h-2.5 w-2.5 rounded-full bg-[#FF5F57]" /><span className="h-2.5 w-2.5 rounded-full bg-[#FEBC2E]" /><span className="h-2.5 w-2.5 rounded-full bg-[#28C840]" />
                <span className="ml-3 truncate rounded-md bg-white/5 px-3 py-0.5 text-[11px] text-white/50">{item.urlLabel || item.name}</span>
              </div>
              <img src={hero.src} alt={hero.alt || hero.caption} loading="lazy" className="w-full transition-transform duration-500 group-hover:scale-[1.02]" />
            </button>
          )}
          {rest.length > 0 && (
            <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
              {rest.map((s, i) => (
                <button key={s.src} type="button" onClick={() => setOpen(i + 1)} className="group overflow-hidden rounded-xl border border-border bg-[#0C0E11]" aria-label={`Open screenshot: ${s.caption}`}>
                  <img src={s.src} alt={s.alt || s.caption} loading="lazy" className="aspect-[16/10] w-full object-cover object-top transition-transform duration-500 group-hover:scale-105" />
                  <span className="block truncate px-2 py-1.5 text-left text-[11px] text-white/60">{s.caption}</span>
                </button>
              ))}
            </div>
          )}
        </div>
      </div>
      {open !== null && <Lightbox shots={item.shots} index={open} onClose={() => setOpen(null)} onMove={move} />}
    </section>
  );
};

const ShowcasePage = () => (
  <>
    <SeoHead title="Product previews: ERP, Help Desk, Lists and More | Unified Hive" description="Real screens from Unified Hive builds: Nexus ERP, a help desk inside Microsoft 365, a SharePoint policy library, and an equipment and approvals hub." path="/showcase" />
    <div className="pt-20">
      <section className="px-4 pt-16 text-center sm:px-6 lg:px-8">
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#06B6D4]">Proof of concept</p>
        <h1 className="mx-auto mt-3 max-w-4xl text-4xl font-extrabold font-heading text-foreground md:text-6xl">Built in the hive, <span className="text-gradient">running today</span></h1>
        <p className="mx-auto mt-5 max-w-2xl text-lg text-muted-foreground">Four things we are building on Microsoft 365 and the cloud. These are real screens from working previews.</p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          {SHOWCASES.map((s) => <a key={s.id} href={`#${s.id}`} className="rounded-full border border-border px-5 py-2 text-sm font-semibold text-foreground hover:border-[#FFD700]">{s.name}</a>)}
        </div>
      </section>
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {SHOWCASES.map((s, i) => <Showcase key={s.id} item={s} flip={i % 2 === 1} />)}
        <div className="pb-20"><NewsletterSignup variant="band" source="/showcase" /></div>
      </div>
    </div>
  </>
);

export default ShowcasePage;
