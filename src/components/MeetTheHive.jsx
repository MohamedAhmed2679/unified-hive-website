import React from 'react';
import { motion } from 'framer-motion';
import { Map } from 'lucide-react';
import { CHARACTERS } from '@/components/HiveGuide';

const ROWS = [
  {
    key: 'hex',
    story: '"I protect and run your hive."',
    points: ['Secure 365 and Zero Trust', 'Global Help Desk, response guaranteed within 24 hours', 'Migrations without drama'],
    accent: '#FFD700',
  },
  {
    key: 'buzz',
    story: '"I do the repetitive work so your people don\'t have to."',
    points: ['Power Automate and Power Apps', 'Copilot readiness and agents', 'Monitoring, drift fixes and licence savings'],
    accent: '#06B6D4',
  },
];

const MeetTheHive = () => (
  <section className="dark bg-[#0C0E11] text-white py-20 overflow-hidden" id="meet-the-hive">
    <div className="container mx-auto px-4 max-w-6xl">
      <div className="text-center max-w-2xl mx-auto mb-12">
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#06B6D4]">Meet the hive</p>
        <h2 className="mt-3 text-3xl md:text-4xl font-bold font-heading">Say hello to Hex and Buzz</h2>
        <p className="mt-4 text-white/70">Our two guides will walk you through the site. Hex looks after security and support; Buzz runs the automation that works quietly in the background.</p>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        {ROWS.map((r, i) => {
          const c = CHARACTERS[r.key];
          return (
            <motion.div
              key={r.key}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="relative grid grid-cols-[42%_1fr] items-center gap-4 rounded-3xl border border-white/[0.08] bg-[#121519] p-6"
            >
              <div className="absolute inset-0 rounded-3xl opacity-40" style={{ background: `radial-gradient(60% 70% at 20% 30%, ${r.accent}33, transparent 70%)` }} />
              <img src={c.img} alt={`${c.name}, the Unified Hive ${r.key === 'hex' ? 'guardian bee' : 'robot bee'}`} loading="lazy" className="relative w-full max-h-64 object-contain drop-shadow-[0_12px_24px_rgba(0,0,0,0.5)]" />
              <div className="relative min-w-0">
                <p className="text-xs font-semibold uppercase tracking-wider" style={{ color: r.accent }}>{c.role}</p>
                <h3 className="mt-1 text-2xl font-bold font-heading">{c.name}</h3>
                <p className="mt-2 text-sm italic text-white/80">{r.story}</p>
                <ul className="mt-3 space-y-1.5 text-sm text-white/70">
                  {r.points.map((p) => <li key={p} className="flex gap-2"><span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full" style={{ background: r.accent }} />{p}</li>)}
                </ul>
                <p className="mt-3 text-xs font-semibold text-white/50">{c.tagline}</p>
              </div>
            </motion.div>
          );
        })}
      </div>

      <div className="mt-10 text-center">
        <button
          onClick={() => window.dispatchEvent(new Event('uh:start-tour'))}
          className="inline-flex items-center gap-2 rounded-xl bg-[#FFD700] px-6 py-3 font-bold text-[#0C0E11] hover:bg-[#F0C800] transition-colors"
        >
          <Map size={18} /> Take the tour with Hex
        </button>
      </div>
    </div>
  </section>
);

export default MeetTheHive;
