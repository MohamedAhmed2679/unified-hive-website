import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';

/* A command window for steps that are typed, not clicked. It types the command. It never shows made-up output. */
const CMD = /^(?:(?:Get|Set|Add|Test|Request|Import|Connect|New|Start|Stop|Enable|Disable|Install|Uninstall|Update|Invoke)-[A-Z]\w+|\.\\\S+\.ps1|(?:reagentc|slmgr|dsregcmd|winver|manage-bde)\b|CMUpdateReset\.exe|cmd \/c|(?:SELECT|USE|EXEC|RESTORE)\s)/;
export const isCommand = (t = '') => CMD.test(t);

const Typed = ({ text, live, still }) => {
  const [n, setN] = useState(live && !still ? 0 : text.length);
  useEffect(() => {
    if (!live || still) { setN(text.length); return undefined; }
    setN(0);
    const step = Math.max(1, Math.round(text.length / 45));
    const t = setInterval(() => setN((x) => { if (x >= text.length) { clearInterval(t); return x; } return x + step; }), 30);
    return () => clearInterval(t);
  }, [text, live, still]);
  return <><span aria-hidden="true">{text.slice(0, n)}</span><span className="sr-only">{text}</span></>;
};

const TerminalBoard = ({ rows, active, onPick, still, guide }) => {
  const box = useRef(null);
  const named = !isCommand(rows[0]);
  const prompt = rows.some((r) => /^(SELECT|USE|EXEC|RESTORE)\s/.test(r)) ? 'SQL>' : rows.some((r) => /^(CMUpdateReset|cmd |reagentc|slmgr|winver|manage-bde|dsregcmd)/.test(r)) ? 'C:\\>' : 'PS C:\\>';
  useEffect(() => { const b = box.current; const el = b && b.querySelector('[aria-current]'); if (el) b.scrollTop = Math.max(0, el.offsetTop - 110); }, [active]);
  return (
    <div className="overflow-hidden rounded-2xl border border-white/10 bg-[#0A0D12] shadow-2xl">
      <div className="flex items-center gap-1.5 border-b border-white/10 bg-white/[0.06] px-4 py-2.5">
        <span className="h-2.5 w-2.5 rounded-full bg-[#FF5F57]" aria-hidden="true" /><span className="h-2.5 w-2.5 rounded-full bg-[#FEBC2E]" aria-hidden="true" /><span className="h-2.5 w-2.5 rounded-full bg-[#28C840]" aria-hidden="true" />
        <span className="ml-2 truncate text-xs text-white/70">{named ? rows[0] : 'PowerShell'}</span>
      </div>
      <div className="relative h-[330px]">
        <div ref={box} className="absolute inset-0 overflow-y-auto p-3 pb-24 font-mono text-[13px] leading-relaxed sm:text-sm">
          {rows.map((r, k) => {
            const on = k === active, cmd = isCommand(r);
            return (
              <button key={k} type="button" onClick={() => onPick(k)} aria-current={on ? 'step' : undefined}
                className={`mb-2 block w-full rounded-lg border px-3 py-2 text-left transition-colors duration-300 ${on ? 'border-[#FFD700] bg-[#FFD700]/10 text-white' : k < active ? 'border-transparent text-white/80' : 'border-transparent text-white/45'}`}>
                {cmd
                  ? r.split(/;\s+/).map((c, n) => <span key={n} className="block break-words"><span className="select-none text-[#22D3EE]" aria-hidden="true">{prompt} </span>{k > active ? c : <Typed text={c} live={on} still={still} />}{on && !still && <motion.span aria-hidden="true" className="ml-0.5 inline-block h-4 w-2 translate-y-0.5 bg-[#FFD700]" animate={{ opacity: [1, 0, 1] }} transition={{ duration: 1, repeat: Infinity }} />}</span>)
                  : <span className="font-sans">{k === 0 && named ? `Open: ${r}` : r}</span>}
              </button>
            );
          })}
        </div>
        <motion.img src={`/characters/${guide}.webp`} alt="" aria-hidden="true" draggable="false" className="pointer-events-none absolute bottom-2 right-3 h-[84px] w-[74px] object-contain drop-shadow-[0_8px_10px_rgba(0,0,0,.6)]" animate={still ? {} : { y: [0, -5, 0], rotate: [-3, 3, -3] }} transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }} />
      </div>
    </div>
  );
};

export default TerminalBoard;
