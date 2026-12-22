import React from 'react';
import { Link } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';
import { Check } from 'lucide-react';
import StepDeck from '@/components/seo/StepDeck';
import { tokenizeInline } from '@/content/seo/site';

export const InlineText = ({ text }) => (
  <>
    {tokenizeInline(text).map((t, i) => {
      if (t.type === 'text') return <React.Fragment key={i}>{t.value}</React.Fragment>;
      if (t.href.startsWith('/')) {
        return (
          <Link key={i} to={t.href} className="text-[#B8860B] dark:text-[#FFD700] underline underline-offset-2 hover:opacity-80">
            {t.label}
          </Link>
        );
      }
      return (
        <a key={i} href={t.href} target="_blank" rel="noopener noreferrer" className="text-[#B8860B] dark:text-[#FFD700] underline underline-offset-2 hover:opacity-80">
          {t.label}
        </a>
      );
    })}
  </>
);

const GUIDES = {
  buzz: { name: 'Buzz', src: '/characters/buzz-sm.webp', alt: 'Buzz, the robot bee' },
  hex: { name: 'Hex', src: '/characters/hex-sm.webp', alt: 'Hex, the guardian bee' },
};

/* Buzz speaks from the left, Hex answers from the right. */
export const GuideChat = ({ lines }) => {
  const still = useReducedMotion();
  return (
  <motion.div initial={still ? false : 'off'} whileInView="on" viewport={{ once: true, amount: 0.4 }} className="not-prose space-y-4 rounded-2xl border border-border bg-muted/40 p-4 sm:p-6" role="group" aria-label="Conversation between Buzz and Hex">
    {lines.map((l, i) => {
      const g = GUIDES[l.who];
      const right = l.who === 'hex';
      return (
        <motion.div key={i} variants={{ off: { opacity: 0, y: 24, x: right ? 40 : -40, scale: 0.9 }, on: { opacity: 1, y: 0, x: 0, scale: 1 } }} transition={{ type: 'spring', stiffness: 160, damping: 16, delay: i * 0.7 }} className={`flex items-end gap-3 ${right ? 'flex-row-reverse' : ''}`}>
          <motion.img animate={still ? {} : { y: [0, -4, 0] }} transition={{ duration: 2.4, repeat: Infinity, ease: 'easeInOut', delay: i * 0.4 }} src={g.src} alt={g.alt} width="56" height="56" loading="lazy" className={`h-12 w-12 shrink-0 rounded-full bg-[#0C0E11] object-cover ring-2 sm:h-14 sm:w-14 ${right ? 'ring-[#FFD700]' : 'ring-[#06B6D4]'}`} />
          <div className={`max-w-[80%] rounded-2xl px-4 py-3 text-base leading-relaxed ${right ? 'rounded-br-sm bg-[#FFD700]/20 dark:bg-[#FFD700]/15' : 'rounded-bl-sm border border-border bg-white dark:bg-white/[0.06]'}`}>
            <span className={`mb-0.5 block text-xs font-bold ${right ? 'text-[#8A5A00] dark:text-[#FFD700]' : 'text-[#0E7490] dark:text-[#22D3EE]'}`}>{g.name}</span>
            <p className="m-0 text-foreground">{l.text}</p>
          </div>
        </motion.div>
      );
    })}
  </motion.div>
  );
};

/* "Label: text" items become cards that tick in one by one. */
const CheckCards = ({ items }) => {
  const still = useReducedMotion();
  return (
    <ul className="grid gap-3">
      {items.map((t, j) => {
        const m = t.match(/^([^:\[\]]{3,80}): (.+)$/s);
        return (
          <motion.li key={j} initial={still ? false : { opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true, amount: 0.3 }} transition={{ duration: 0.4, delay: Math.min(j, 6) * 0.08 }} whileHover={still ? undefined : { x: 6 }} className="flex gap-3 rounded-xl border border-border bg-white p-4 text-base dark:bg-white/[0.04]">
            <motion.span initial={still ? false : { scale: 0 }} whileInView={{ scale: 1 }} viewport={{ once: true }} transition={{ type: 'spring', stiffness: 260, damping: 14, delay: 0.2 + Math.min(j, 6) * 0.08 }} className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-[#FFD700] text-[#0C0E11]"><Check size={14} aria-hidden="true" /></motion.span>
            <span className="min-w-0 break-words">{m ? <><strong className="block text-foreground">{m[1]}</strong><InlineText text={m[2]} /></> : <InlineText text={t} />}</span>
          </motion.li>
        );
      })}
    </ul>
  );
};

const RichText = ({ blocks = [] }) => (
  <div className="space-y-5 text-base md:text-lg leading-relaxed text-foreground/85">
    {blocks.map((b, i) => {
      if (b.h2) return <motion.h2 key={i} initial={{ opacity: 0, x: -24 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.45 }} className="text-2xl md:text-3xl font-bold text-foreground font-heading pt-6">{b.h2}</motion.h2>;
      if (b.h3) return <h3 key={i} className="text-xl font-bold text-foreground font-heading pt-2">{b.h3}</h3>;
      if (b.p) return <p key={i}><InlineText text={b.p} /></p>;
      if (b.chat) return <GuideChat key={i} lines={b.chat} />;
      if (b.table) {
        return (
          <div key={i} className="lg:-mx-16">
            <div className="overflow-x-auto rounded-2xl border border-border bg-white dark:bg-white/[0.04]">
              <table className="w-full border-collapse text-left text-sm max-sm:block md:text-base">
                <thead className="bg-[#0C0E11] text-white max-sm:sr-only"><tr>{b.table.head.map((h) => <th key={h} scope="col" className="px-4 py-3 font-semibold">{h}</th>)}</tr></thead>
                <tbody className="max-sm:block">{b.table.rows.map((r, j) => <tr key={j} className="border-t border-border align-top max-sm:block max-sm:px-4 max-sm:py-3 max-sm:first:border-t-0">{r.map((c, k) => (k === 0 ? <th key={k} scope="row" className="px-4 py-3 font-semibold text-foreground max-sm:block max-sm:p-0 max-sm:text-base">{c}</th> : <td key={k} className={`break-words px-4 py-3 max-sm:block max-sm:p-0 max-sm:pt-1.5 ${c ? '' : 'max-sm:hidden'}`}><span className="font-semibold text-muted-foreground sm:hidden">{b.table.head[k]}: </span><InlineText text={c} /></td>))}</tr>)}</tbody>
              </table>
            </div>
          </div>
        );
      }
      if (b.img) {
        return (
          <figure key={i} className="py-2">
            <img src={b.img} alt={b.alt} width={b.w} height={b.h} loading="lazy" className="w-full h-auto rounded-xl border border-border bg-white" />
            <figcaption className="mt-2 text-sm text-muted-foreground">{b.caption}</figcaption>
          </figure>
        );
      }
      if (b.ul) {
        const links = b.ul.every((t) => /^\[/.test(t));
        if (!links) return <CheckCards key={i} items={b.ul} />;
        return (
          <ul key={i} className="list-disc pl-6 space-y-2">
            {b.ul.map((item, j) => <li key={j}><InlineText text={item} /></li>)}
          </ul>
        );
      }
      if (b.ol) {
        const head = [...blocks.slice(0, i)].reverse().find((x) => x.h2 || x.h3);
        return <StepDeck key={i} steps={b.ol} title={head ? head.h3 || head.h2 : 'Steps'} renderText={(t) => <InlineText text={t} />} />;
      }
      return null;
    })}
  </div>
);

export const FaqList = ({ faqs = [] }) => {
  if (!faqs.length) return null;
  return (
    <section className="mt-14" aria-labelledby="faq-heading">
      <h2 id="faq-heading" className="text-2xl md:text-3xl font-bold text-foreground font-heading mb-6">Frequently asked questions</h2>
      <div className="space-y-4">
        {faqs.map((f, i) => (
          <div key={i} className="glass-card p-5">
            <h3 className="font-bold text-foreground font-heading mb-2">{f.q}</h3>
            <p className="text-muted-foreground"><InlineText text={f.a} /></p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default RichText;
