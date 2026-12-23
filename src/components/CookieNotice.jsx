import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';

/* The site runs no analytics or advertising scripts, so this is a notice, not a consent wall.
   If analytics is added later, load it only after an explicit "Accept" and bring back a Decline button. */
const read = () => { try { return localStorage.getItem('cookie-consent'); } catch { return 'blocked'; } };

const CookieNotice = () => {
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    if (read()) return undefined;
    const t = setTimeout(() => setVisible(true), 1500);
    return () => clearTimeout(t);
  }, []);
  const dismiss = () => { try { localStorage.setItem('cookie-consent', 'acknowledged'); } catch { /* private mode */ } setVisible(false); };

  return (
    <AnimatePresence>
      {visible && (
        <motion.div initial={{ y: 60, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: 60, opacity: 0 }} role="region" aria-label="Privacy notice"
          className="fixed inset-x-3 bottom-3 z-[9999] mx-auto flex max-w-xl items-center gap-4 rounded-2xl border border-black/10 bg-white p-4 shadow-2xl dark:border-white/10 dark:bg-[#191D22]">
          <p className="flex-1 text-sm leading-relaxed text-muted-foreground">We only store what the site needs, such as your theme and chat. No ads or tracking. <Link to="/cookies" className="font-semibold text-foreground underline">Details</Link></p>
          <button type="button" onClick={dismiss} className="shrink-0 rounded-full bg-[#FFD700] px-5 py-2.5 text-sm font-bold text-[#0C0E11] hover:bg-[#F0C800]">Got it</button>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default CookieNotice;
