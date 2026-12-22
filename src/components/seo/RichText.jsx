import React from 'react';
import { Link } from 'react-router-dom';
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

const RichText = ({ blocks = [] }) => (
  <div className="space-y-5 text-base md:text-lg leading-relaxed text-foreground/85">
    {blocks.map((b, i) => {
      if (b.h2) return <h2 key={i} className="text-2xl md:text-3xl font-bold text-foreground font-heading pt-6">{b.h2}</h2>;
      if (b.h3) return <h3 key={i} className="text-xl font-bold text-foreground font-heading pt-2">{b.h3}</h3>;
      if (b.p) return <p key={i}><InlineText text={b.p} /></p>;
      if (b.img) {
        return (
          <figure key={i} className="py-2">
            <img src={b.img} alt={b.alt} width={b.w} height={b.h} loading="lazy" className="w-full h-auto rounded-xl border border-border bg-white" />
            <figcaption className="mt-2 text-sm text-muted-foreground">{b.caption}</figcaption>
          </figure>
        );
      }
      if (b.ul) {
        return (
          <ul key={i} className="list-disc pl-6 space-y-2">
            {b.ul.map((item, j) => <li key={j}><InlineText text={item} /></li>)}
          </ul>
        );
      }
      if (b.ol) {
        return (
          <ol key={i} className="list-decimal pl-6 space-y-2">
            {b.ol.map((item, j) => <li key={j}><InlineText text={item} /></li>)}
          </ol>
        );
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
