import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { SHOWCASES } from '@/content/showcases';

/* Home-page hook: real screens from the platforms we build, linking to /showcase. */
const ShowcaseTeaser = () => (
  <section className="py-20 px-4 sm:px-6 lg:px-8" aria-labelledby="showcase-teaser">
    <div className="mx-auto max-w-7xl">
      <div className="mb-10 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div className="max-w-2xl">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#06B6D4]">Built in the hive</p>
          <h2 id="showcase-teaser" className="mt-3 text-3xl font-extrabold font-heading text-foreground md:text-4xl">We don't just set up Microsoft 365. We build on it.</h2>
          <p className="mt-3 text-muted-foreground">Real screens from our own builds: an ERP, a help desk that lives inside a Microsoft 365 tenant, a SharePoint policy library, and an equipment and approvals hub.</p>
        </div>
        <Link to="/showcase" className="inline-flex shrink-0 items-center gap-2 rounded-full bg-[#FFD700] px-6 py-3 text-sm font-bold text-[#0C0E11] hover:bg-[#F0C800]">See the previews<ArrowRight size={16} aria-hidden="true" /></Link>
      </div>
      <div className="grid gap-6 md:grid-cols-2">
        {SHOWCASES.map((s) => s.shots[0] && (
          <Link key={s.id} to={`/showcase#${s.id}`} className="dark group block overflow-hidden rounded-2xl border border-border bg-[#0C0E11] shadow-xl">
            <div className="overflow-hidden"><img src={s.shots[0].src} alt={s.shots[0].caption} loading="lazy" className="aspect-[16/10] w-full object-cover object-top transition-transform duration-700 group-hover:scale-[1.04]" /></div>
            <div className="flex items-center justify-between gap-4 p-5 text-white">
              <div className="min-w-0"><p className="text-xs font-semibold uppercase tracking-wider text-[#06B6D4]">{s.kicker}</p><h3 className="mt-1 text-xl font-bold font-heading">{s.name}</h3><p className="mt-1 text-sm text-white/60">{s.hook}</p></div>
              <ArrowRight className="shrink-0 text-[#FFD700] transition-transform group-hover:translate-x-1" aria-hidden="true" />
            </div>
          </Link>
        ))}
      </div>
    </div>
  </section>
);

export default ShowcaseTeaser;
