import VideoFeature, { GODADDY_VIDEO } from '@/components/VideoFeature';
import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowRight, CheckCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import SeoHead from '@/components/seo/SeoHead';
import RichText, { FaqList } from '@/components/seo/RichText';
import NotFoundPage from '@/pages/NotFoundPage';
import {
  findLandingPage, linkCard, serviceSchema, faqSchema, breadcrumbSchema,
} from '@/content/seo/app';

export const RelatedLinks = ({ paths = [], heading = 'Related reading' }) => {
  const cards = paths.map(linkCard).filter(Boolean);
  if (!cards.length) return null;
  return (
    <section className="mt-14" aria-labelledby="related-heading">
      <h2 id="related-heading" className="text-2xl font-bold text-foreground font-heading mb-6">{heading}</h2>
      <div className="grid md:grid-cols-2 gap-4">
        {cards.map((c) => (
          <Link key={c.path} to={c.path} className="glass-card p-5 block hover:border-[#FFD700]/40 transition-colors group">
            <span className="text-xs font-semibold uppercase tracking-wider text-[#06B6D4]">{c.kind}</span>
            <h3 className="font-bold text-foreground font-heading mt-1 group-hover:text-[#B8860B] dark:group-hover:text-[#FFD700] transition-colors">{c.title}</h3>
            <p className="text-sm text-muted-foreground mt-1 line-clamp-2">{c.summary}</p>
          </Link>
        ))}
      </div>
    </section>
  );
};

export const CtaBox = () => (
  <section className="mt-14 rounded-2xl bg-gradient-to-br from-[#001F3F] to-[#003366] text-white p-8 md:p-10 text-center">
    <h2 className="text-2xl md:text-3xl font-bold font-heading mb-3">Talk to the Hive</h2>
    <p className="text-gray-200 max-w-xl mx-auto mb-6">
      Book a free 30-minute call. We'll look at your setup and tell you honestly what we'd do.
    </p>
    <div className="flex flex-col sm:flex-row gap-3 justify-center">
      <Button asChild className="btn-premium text-base px-8 py-6 rounded-full">
        <Link to="/book-demo">Book a free call <ArrowRight className="ml-2" size={18} /></Link>
      </Button>
      <Button asChild variant="outline" className="bg-transparent border border-white/30 text-white hover:bg-white/10 hover:text-white text-base px-8 py-6 rounded-full">
        <a href="tel:+19035005770">Call +1 903 500 5770</a>
      </Button>
    </div>
  </section>
);

const LandingPage = ({ section }) => {
  const { slug } = useParams();
  const page = findLandingPage(section, slug);
  if (!page) return <NotFoundPage />;

  const sectionLabel = section === 'industries' ? 'Industries' : 'Services';

  return (
    <>
      <SeoHead
        title={page.metaTitle}
        description={page.metaDescription}
        path={page.path}
        schemas={[
          serviceSchema(page),
          faqSchema(page.faqs),
          breadcrumbSchema([
            { name: 'Home', path: '/' },
            { name: sectionLabel, path: '/services' },
            { name: page.navTitle, path: page.path },
          ]),
        ]}
      />

      <div className="pt-20">
        <section className="relative py-16 md:py-24 overflow-hidden">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <nav aria-label="Breadcrumb" className="text-sm text-muted-foreground mb-6">
              <Link to="/" className="hover:text-[#FFD700]">Home</Link>
              <span className="mx-2">/</span>
              <Link to="/services" className="hover:text-[#FFD700]">{sectionLabel}</Link>
              <span className="mx-2">/</span>
              <span className="text-foreground">{page.navTitle}</span>
            </nav>
            <span className="text-xs font-semibold uppercase tracking-[0.15em] text-[#06B6D4]">{page.eyebrow}</span>
            <h1 className="text-4xl md:text-5xl font-bold text-foreground font-heading mt-3 mb-6">{page.title}</h1>
            <p className="text-lg md:text-xl text-muted-foreground leading-relaxed">{page.intro}</p>

            {page.highlights && (
              <ul className="grid sm:grid-cols-2 gap-3 mt-8">
                {page.highlights.map((h) => (
                  <li key={h} className="glass-card p-4 flex items-start gap-3">
                    <CheckCircle size={18} className="text-[#06B6D4] mt-0.5 flex-shrink-0" aria-hidden="true" />
                    <span className="text-sm text-foreground/85">{h}</span>
                  </li>
                ))}
              </ul>
            )}

            <div className="flex flex-col sm:flex-row gap-4 mt-10">
              <Button asChild className="btn-premium text-base px-8 py-6 rounded-full">
                <Link to="/book-demo">Book a free call <ArrowRight className="ml-2" size={18} /></Link>
              </Button>
              <Button asChild variant="outline" className="bg-transparent border border-[#001F3F]/[0.15] dark:border-white/[0.1] text-foreground hover:bg-[#001F3F]/[0.04] dark:hover:bg-white/[0.04] text-base px-8 py-6 rounded-full">
                <Link to="/contact">Contact us</Link>
              </Button>
            </div>
          </div>
        </section>

        <article className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 pb-20">
          {page.slug === 'godaddy-microsoft-365-migration' && <VideoFeature video={GODADDY_VIDEO} />}
          <RichText blocks={page.body} />
          <FaqList faqs={page.faqs} />
          <RelatedLinks paths={page.related} />
          <CtaBox />
        </article>
      </div>
    </>
  );
};

export default LandingPage;
