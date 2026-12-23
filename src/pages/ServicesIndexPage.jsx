import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import SeoHead from '@/components/seo/SeoHead';
import { CtaBox } from '@/pages/LandingPage';
import { landingPages, breadcrumbSchema, absoluteUrl } from '@/content/seo/app';

export const SERVICES_META = {
  title: 'Microsoft 365, Intune & IT Services | Unified Hive',
  description: 'Unified Hive services: free GoDaddy to Microsoft 365 migration, managed Intune, Microsoft 365 support and security, Power Platform apps, and web and app development.',
};

const Group = ({ heading, items }) => (
  <section className="mt-12">
    <h2 className="text-2xl md:text-3xl font-bold text-foreground font-heading mb-6">{heading}</h2>
    <div className="grid md:grid-cols-2 gap-5">
      {items.map((p) => (
        <Link key={p.path} to={p.path} className="glass-card p-6 block hover:border-[#FFD700]/40 transition-colors group">
          <span className="text-xs font-semibold uppercase tracking-wider text-[#06B6D4]">{p.eyebrow}</span>
          <h3 className="text-lg font-bold text-foreground font-heading mt-1 group-hover:text-[#B8860B] dark:group-hover:text-[#FFD700] transition-colors">{p.navTitle}</h3>
          <p className="text-sm text-muted-foreground mt-2">{p.metaDescription}</p>
          <span className="inline-flex items-center gap-1 text-sm font-semibold text-foreground mt-4">Learn more <ArrowRight size={14} aria-hidden="true" /></span>
        </Link>
      ))}
    </div>
  </section>
);

const ServicesIndexPage = () => {
  const services = landingPages.filter((p) => p.section === 'services');
  const industries = landingPages.filter((p) => p.section === 'industries');
  return (
    <>
      <SeoHead
        title={SERVICES_META.title}
        description={SERVICES_META.description}
        path="/services"
        schemas={[
          {
            '@context': 'https://schema.org',
            '@type': 'ItemList',
            name: 'Unified Hive services',
            itemListElement: landingPages.map((p, i) => ({ '@type': 'ListItem', position: i + 1, name: p.navTitle, url: absoluteUrl(p.path) })),
          },
          breadcrumbSchema([{ name: 'Home', path: '/' }, { name: 'Services', path: '/services' }]),
        ]}
      />
      <div className="pt-20">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24">
          <h1 className="text-4xl md:text-5xl font-bold text-foreground font-heading mb-5">Microsoft 365, device management and IT services</h1>
          <p className="text-lg text-muted-foreground max-w-3xl">
            Unified Hive is a remote-first IT partner for small and growing businesses in the US, the UK and Europe, Australia and the Gulf.
            Our work is led by a cloud solution architect with about 10 years of Microsoft experience.
          </p>
          <Group heading="Services" items={services} />
          <Group heading="Industries" items={industries} />
          <p className="text-muted-foreground mt-12">
            Looking for our full solution catalogue? See <Link to="/solutions" className="underline underline-offset-2">all solutions</Link> or read the <Link to="/blog" className="underline underline-offset-2">blog</Link>.
          </p>
          <CtaBox />
        </div>
      </div>
    </>
  );
};

export default ServicesIndexPage;
