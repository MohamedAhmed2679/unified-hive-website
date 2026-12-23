import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowRightLeft, Shield, Sparkles, Zap, CheckCircle, Headphones } from 'lucide-react';

/* The hero's honeycomb: six things we do, around Buzz. It steps through them until someone points at one. */
const CELLS = [
  { icon: ArrowRightLeft, name: 'Migration', text: 'Email, files and Teams moved to Microsoft 365 with a tested cutover.', to: '/solutions/microsoft-365-migration', pos: [16.67, 0] },
  { icon: Shield, name: 'Security', text: 'MFA, Conditional Access and Defender, set up on Zero Trust principles.', to: '/solutions/secure-365', pos: [50, 0] },
  { icon: Sparkles, name: 'Copilot', text: 'Fix oversharing first, then roll Copilot out to the right people.', to: '/solutions/sharepoint-security', pos: [66.67, 30] },
  { icon: Zap, name: 'Automation', text: 'Approvals, onboarding and reports that run without anyone chasing them.', to: '/solutions/power-automate-workflows', pos: [50, 60] },
  { icon: Headphones, name: 'Help desk', text: 'Remote support for your people, in any country.', to: '/global-help-desk', pos: [16.67, 60] },
  { icon: CheckCircle, name: 'Governance', text: 'Access reviews, licence checks and drift monitoring, month after month.', to: '/solutions/managed-365', pos: [0, 30] },
];

const HiveMap = () => {
  const [active, setActive] = useState(0);
  const held = useRef(false);
  const root = useRef(null);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    let seen = true;
    const io = new IntersectionObserver(([e]) => { seen = e.isIntersecting; });
    io.observe(root.current);
    const id = setInterval(() => { if (seen && !held.current && !document.hidden) setActive((a) => (a + 1) % CELLS.length); }, 3200);
    return () => { clearInterval(id); io.disconnect(); };
  }, []);

  const cell = CELLS[active];
  return (
    <div ref={root} className="mx-auto w-full max-w-[470px]" onPointerEnter={() => { held.current = true; }} onPointerLeave={() => { held.current = false; }} onFocus={() => { held.current = true; }} onBlur={() => { held.current = false; }}>
      <nav aria-label="What we do" className="relative w-full" style={{ aspectRatio: '1.0392' }}>
        {CELLS.map((c, i) => (
          <Link key={c.name} to={c.to} onPointerEnter={() => setActive(i)} onFocus={() => setActive(i)}
            className={`hive-cell hex absolute block p-[1.5px] ${i === active ? 'on' : ''}`} style={{ left: `calc(${c.pos[0]}% + 4px)`, top: `calc(${c.pos[1]}% + 4px)`, width: 'calc(33.33% - 8px)', height: 'calc(40% - 8px)' }}>
            <span className="hex flex h-full w-full flex-col items-center justify-center gap-1.5 text-foreground">
              <c.icon className="h-6 w-6 sm:h-7 sm:w-7" aria-hidden="true" />
              <span className="font-heading text-[13px] font-bold sm:text-[15px]">{c.name}</span>
            </span>
          </Link>
        ))}
        <div className="pointer-events-none absolute z-[3]" style={{ left: '33.33%', top: '30%', width: '33.33%', height: '40%' }}>
          <span className="hex absolute inset-1 bg-[#0C0E11] dark:bg-[#06B6D4]/20" />
          <img src="/characters/buzz.webp" alt="" width="400" height="500" fetchpriority="high" className="hive-buzz absolute inset-x-0 -top-[12%] h-[118%] w-full object-contain drop-shadow-[0_14px_18px_rgba(0,0,0,.35)]" />
        </div>
      </nav>
      <p className="mx-auto mt-5 min-h-[3.5rem] max-w-sm text-center text-[15px] leading-relaxed text-muted-foreground">
        {cell.text}{' '}
        <Link to={cell.to} className="inline-flex items-center gap-1 whitespace-nowrap font-semibold text-[#06B6D4] hover:underline" aria-label={`More about ${cell.name}`}>See how<ArrowRight size={14} aria-hidden="true" /></Link>
      </p>
    </div>
  );
};

export default HiveMap;
