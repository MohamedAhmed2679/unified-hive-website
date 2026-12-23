import React, { useState, useEffect, useRef } from 'react';
import { Helmet } from 'react-helmet';
import { Link } from 'react-router-dom';
import { motion, useInView } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Shield, Zap, ArrowRight, ChevronDown, CheckCircle, ArrowRightLeft, Sparkles, Headphones, Briefcase, Landmark, HeartPulse, Scale, Building2, Store, Cpu, GraduationCap } from 'lucide-react';

import HiveMap from '@/components/HiveMap';
import { UHAnalytics } from '@/lib/analytics';
import TrustSignals from '@/components/TrustSignals';
import Testimonials from '@/components/Testimonials';
import ProductShowcase from '@/components/ProductShowcase';
import TextRotate from '@/components/TextRotate';
import MagneticButton from '@/components/MagneticButton';
import MeetTheHive from '@/components/MeetTheHive';
import ShowcaseTeaser from '@/components/ShowcaseTeaser';
import NewsletterSignup from '@/components/NewsletterSignup';

/* ── Animated Counter ── */
const AnimatedCounter = ({ value, suffix = '', prefix = '' }) => {
  const numericValue = parseInt(value.replace(/[^0-9]/g, ''));
  const [count, setCount] = useState(numericValue);
  const [done, setDone] = useState(false);
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-100px' });

  useEffect(() => {
    if (!inView || isNaN(numericValue)) return;
    let start = 0;
    const duration = 2000;
    const step = (timestamp) => {
      if (!start) start = timestamp;
      const progress = Math.min((timestamp - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.round(eased * numericValue));
      if (progress < 1) requestAnimationFrame(step);
      else setDone(true);
    };
    requestAnimationFrame(step);
  }, [inView, numericValue]);

  return (
    <motion.span
      ref={ref}
      animate={done ? { scale: [1, 1.12, 1] } : {}}
      transition={{ duration: 0.4, ease: 'easeOut' }}
    >
      {prefix}{count}{suffix}
    </motion.span>
  );
};

/* ── Pricing Card ── */
// Annual billing takes 20% off the monthly price.
const priceFor = (price, cycle) => (cycle === 'annual' && price.startsWith('$') ? `$${Math.round(Number(price.replace(/[^0-9]/g, '')) * 0.8).toLocaleString('en-US')}/mo` : price);

const PricingCard = ({ plan, billingCycle, featured }) => (
  <div className={`glass-card p-6 md:p-8 flex flex-col h-full transition-all duration-500 relative group w-full ${featured ? 'ring-1 ring-[#FFD700]/30 popular-card-glow' : ''}`}>
    <div className="absolute top-4 left-4 text-[10px] font-bold px-2 py-1 rounded-full uppercase tracking-wider bg-[#001F3F]/[0.04] dark:bg-white/[0.06] text-[#001F3F]/50 dark:text-white/50 border border-[#001F3F]/[0.08] dark:border-white/[0.06]">
      Customizable
    </div>
    {plan.isPopular && (
      <div className="absolute top-4 right-4 bg-gradient-to-r from-[#FFD700] to-[#F0C800] text-[#0C0E11] text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider">
        Most Popular
      </div>
    )}

    <h3 className="text-xl font-bold text-foreground font-heading mb-1 mt-8 md:mt-6">{plan.name}</h3>
    <p className="text-sm text-muted-foreground mb-6">{plan.idealFor}</p>

    <div className="mb-6">
      <span className="text-3xl font-extrabold text-foreground font-heading">{priceFor(plan.price, billingCycle)}</span>
      {billingCycle === 'annual' && plan.price.includes('$') && (
        <span className="block text-xs text-[#06B6D4] font-semibold mt-1">Billed annually, normally {plan.price}</span>
      )}
    </div>

    <div className="flex-1 mb-8">
      <h4 className="text-xs font-semibold text-muted-foreground mb-3 uppercase tracking-[0.15em]">Key Benefits</h4>
      <ul className="space-y-3">
        {plan.benefits.map((benefit, i) => (
          <li key={i} className="flex items-start text-sm text-muted-foreground">
            <CheckCircle size={15} className="text-[#06B6D4] mr-2.5 mt-0.5 flex-shrink-0" />
            <span className="flex-1">{benefit}</span>
          </li>
        ))}
      </ul>
    </div>

      <Button
        asChild
        className={`w-full font-semibold py-6 rounded-lg text-base transition-all duration-300 ${featured ? 'btn-premium' : 'bg-[#001F3F]/[0.06] dark:bg-white/[0.06] hover:bg-[#001F3F]/[0.1] dark:hover:bg-white/[0.1] text-[#001F3F] dark:text-white border border-[#001F3F]/[0.1] dark:border-white/[0.08] hover:border-[#001F3F]/[0.2] dark:hover:border-white/[0.15]'}`}
        onClick={() => UHAnalytics.trackClick(plan.ctaText, `pricing_${plan.name}`)}
      >
        <Link to={plan.ctaLink} className="block w-full mt-auto">
          {plan.ctaText}
        </Link>
      </Button>
  </div>
);

const HomePage = () => {
  const [billingCycle, setBillingCycle] = useState('monthly');

  const stats = [
    { value: '24', suffix: 'h', label: 'Response Guarantee' },
    { value: '30', prefix: '<', suffix: ' min', label: 'Usual Pick-up' },
    { value: '50', suffix: '+', label: 'Free Guides' },
    { value: '3', suffix: '', label: 'Own Apps Built' },
  ];

  const pricingPlans = [
    { name: "Free Consulting", idealFor: "Find out where you stand.", price: "Free", benefits: ["30-minute call about your setup", "Microsoft 365 security check", "Licence and cost review", "Recommended next steps"], ctaText: "Book your call", ctaLink: "/book-demo" },
    { name: "Free Migration", idealFor: "Move to Microsoft 365 at no cost.", price: "Free", benefits: ["Email and calendars moved", "OneDrive and SharePoint files moved", "Domain and DNS cutover", "Checks after the move", "Onboarding session for your team"], ctaText: "Start your migration", ctaLink: "/contact?plan=Free+Migration" },
    { name: "Individuals", idealFor: "Consultants and freelancers.", price: "$700/mo", benefits: ["Full-time support during working hours", "Help with Outlook, Teams and OneDrive", "Sign-in, MFA and account security", "Laptop and phone setup"], ctaText: "Get started", ctaLink: "/contact?plan=Individuals" },
    { name: "Startups", idealFor: "Young teams without in-house IT.", price: "$1,000/mo", benefits: ["Help desk for your team during working hours", "Microsoft 365 administration", "Security essentials: MFA and Conditional Access", "Setup for joiners, removal for leavers", "Monthly strategy call"], ctaText: "Get started", ctaLink: "/contact?plan=Startups" },
    { name: "SMB", idealFor: "Growing businesses that need managed IT.", price: "$2,500/mo", benefits: ["Everything in Startups", "Devices managed with Intune", "Security monitoring with Microsoft Defender", "Power Automate workflows", "SOC 2 readiness review", "Strategy call every two weeks"], ctaText: "Get started", ctaLink: "/contact?plan=SMB", isPopular: true },
    { name: "Enterprise", idealFor: "Large organizations with complex needs.", price: "Contact for quote", benefits: ["Everything in SMB", "24/7 dedicated support and custom SLA", "Zero Trust implementation", "Copilot readiness and data protection", "On-premises to cloud migration", "Dedicated architect and quarterly reviews"], ctaText: "Contact sales", ctaLink: "/contact?plan=Enterprise" },
  ];

  const faqs = [
    { q: "Can I switch plans later?", a: "Yes, you can upgrade or downgrade your plan at any time. Changes take effect in the next billing cycle. No penalties or fees for switching." },
    { q: "Do you offer custom consulting?", a: "Absolutely. Our Enterprise plan is fully customizable, and we also offer project-based consulting rates. Contact us to discuss your specific requirements." },
    { q: "What is your cancellation policy?", a: "Monthly plans can be cancelled with 30 days notice. Annual plans are non-refundable but can be transferred to another organization." },
    { q: "How quickly can you start a project?", a: "Most engagements begin within 1–2 days of signing. We start with an assessment phase that typically takes 2–4 days, followed by implementation." },
    { q: "Do you work with companies outside the US?", a: "Yes. Unified Hive is remote-first and supports organizations worldwide, with 24/7 support available and coverage across multiple time zones." },
    { q: "Do you help with Microsoft Copilot?", a: "Yes. We start with a readiness review of permissions, oversharing and data protection in SharePoint, OneDrive and Teams, then help you pilot Copilot with the right users and measure adoption." },
  ];

  const heroWords = ['Microsoft 365', 'your devices', 'your data', 'your workflows'];

  return (
    <>
      <Helmet>
        <title>Microsoft 365 Security, Automation & IT Support | Unified Hive</title>
        <meta name="description" content="Microsoft 365 migration, security, Intune, Copilot readiness, automation and a global help desk for growing businesses. Book a free Microsoft 365 health check." />
        <script type="application/ld+json">
          {JSON.stringify({ 
            "@context": "https://schema.org", 
            "@type": ["Organization", "LocalBusiness", "ITService"], 
            "name": "Unified Hive", 
            "url": "https://unifiedhive.com", 
            "logo": "https://www.unifiedhive.com/logo-512.png",
            "description": "Unified Hive helps growing organizations secure, automate and manage Microsoft 365: migration, identity and data security, Copilot readiness, business process automation and ongoing governance.",
            "areaServed": "Worldwide",
            "address": {
              "@type": "PostalAddress",
              "streetAddress": "700 A.D. Mosley Street",
              "addressLocality": "Ferris",
              "addressRegion": "TX",
              "postalCode": "75125",
              "addressCountry": "US"
            },
            "contactPoint": {
              "@type": "ContactPoint",
              "email": "info@unifiedhive.com",
              "telephone": "+19035005770",
              "contactType": "customer service"
            },
            "sameAs": [
              "https://www.linkedin.com/company/unifiedhive",
              "https://x.com/UnifiedHive",
              "https://www.youtube.com/channel/UCuOzD6hbJpcaRqgswo37CzA",
              "https://www.facebook.com/profile.php?id=61585777135146",
              "https://www.instagram.com/unifiedhive",
              "https://www.tiktok.com/@unifiedhive",
              "https://github.com/Unifiedhive",
              "https://www.reddit.com/u/unifiedhive"
            ]
          })}
        </script>
      </Helmet>

      {/* ──── Hero Section ──── */}
      <section className="relative overflow-hidden pb-14 pt-28 lg:pb-20 lg:pt-36">
        <div className="absolute inset-0 bg-gradient-to-b from-[#0C0E11] via-[#0C0E11] to-[#121519] dark:opacity-100 opacity-0 pointer-events-none z-0" />
        <div className="absolute inset-0 bg-gradient-to-b from-white via-white to-[#F1F5F9] dark:opacity-0 opacity-100 pointer-events-none z-0" />
        <div aria-hidden="true" className="absolute inset-0 pointer-events-none" style={{ background: 'radial-gradient(36% 46% at 76% 42%, rgba(255,215,0,.13), transparent 70%), radial-gradient(34% 44% at 92% 74%, rgba(6,182,212,.13), transparent 70%)' }} />

        <div className="relative z-10 mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:px-8 lg:grid-cols-[1.12fr_.88fr] lg:gap-10">
          <div className="hero-in min-w-0 text-center lg:text-left">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-[#001F3F]/[0.1] dark:border-white/[0.08] bg-[#001F3F]/[0.03] dark:bg-white/[0.03] text-xs font-medium text-muted-foreground tracking-wider uppercase">
              <span className="w-1.5 h-1.5 rounded-full bg-[#06B6D4]" />
              All in one hive
            </span>
            <h1 className="mt-5 mb-6 font-heading font-extrabold text-foreground text-[clamp(2.4rem,5.1vw,4.4rem)] leading-[1.08]">
              Secure, automate &amp; manage{' '}
              <span className="block min-h-[1.15em] pb-[.08em]"><TextRotate words={heroWords} interval={3200} className="text-gradient" /></span>
            </h1>
            <p className="mx-auto mb-8 max-w-xl text-lg leading-relaxed text-muted-foreground lg:mx-0">
              Unified Hive moves growing businesses to Microsoft 365, locks down identity and data, automates the busywork, and supports your people wherever they work.
            </p>
            <div className="flex flex-col gap-3 sm:flex-row sm:justify-center lg:justify-start">
              <MagneticButton strength={6}>
                <Button asChild className="btn-premium rounded-full text-base px-8 py-6 w-full sm:w-auto" onClick={() => UHAnalytics.trackClick('get_roadmap', 'hero_cta')}>
                  <Link to="/book-demo">Get your IT roadmap <ArrowRight className="w-4 h-4 ml-2" aria-hidden="true" /></Link>
                </Button>
              </MagneticButton>
              <Button asChild variant="outline" className="bg-transparent border border-[#001F3F]/[0.18] dark:border-white/[0.16] text-foreground hover:bg-[#001F3F]/[0.04] dark:hover:bg-white/[0.06] text-base px-8 py-6 rounded-full w-full sm:w-auto" onClick={() => UHAnalytics.trackClick('explore_solutions', 'hero_cta')}>
                <Link to="/solutions">Explore solutions</Link>
              </Button>
            </div>
            <p className="mt-6 text-sm text-muted-foreground">Starts with a free 30-minute assessment. <Link to="/outcomes" className="font-semibold text-[#06B6D4] hover:underline">See who we support</Link></p>
          </div>
          <HiveMap />
        </div>
      </section>

      {/* ──── Stats Bar ──── */}
      <section className="relative py-10 md:py-12 border-y border-white/[0.04] dark:border-white/[0.04]">
        <div className="absolute inset-0 bg-[#0C0E11]/50 dark:bg-[#0C0E11]/50 backdrop-blur-sm opacity-0 dark:opacity-100" />
        <div className="absolute inset-0 bg-white/50 backdrop-blur-sm dark:opacity-0 opacity-100" />
        <div className="max-w-6xl mx-auto px-4 relative z-10">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12">
            {stats.map((stat, i) => (
              <motion.div
                key={i}
                className="text-center"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ delay: i * 0.1, duration: 0.5 }}
              >
                <div className="text-4xl md:text-5xl font-extrabold font-heading text-gradient mb-2">
                  <AnimatedCounter value={stat.value} suffix={stat.suffix} prefix={stat.prefix} />
                </div>
                <p className="text-sm text-muted-foreground font-medium tracking-wider uppercase">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ──── Value Props ──── */}
      <section className="relative py-20 md:py-28">
        <div className="absolute inset-0 bg-[#121519]/50 dark:bg-[#121519]/50 backdrop-blur-sm opacity-0 dark:opacity-100" />
        <div className="absolute inset-0 bg-[#F1F5F9]/70 backdrop-blur-sm dark:opacity-0 opacity-100" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div className="text-center mb-16" initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}>
            <h2 className="text-display-sm font-heading text-foreground mb-4">One team for all of Microsoft 365</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">Migrate, secure, automate and run it with the same people, start to finish.</p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
            {[
              { icon: ArrowRightLeft, title: "Microsoft 365 Migration", desc: "Move email, files and Teams from Google Workspace, GoDaddy or on-premises Exchange with a tested cutover and rollback plan.", color: "from-[#06B6D4] to-[#0891B2]", to: "/solutions/microsoft-365-migration" },
              { icon: Shield, title: "Identity & Data Security", desc: "MFA, Conditional Access, Intune and Defender baselines built on Zero Trust, so access is verified and sensitive data stays protected.", color: "from-[#FFD700] to-[#F0C800]", to: "/solutions/secure-365" },
              { icon: Sparkles, title: "Copilot Readiness", desc: "Fix oversharing in SharePoint and OneDrive, set sensitivity labels and DLP, then pilot Microsoft Copilot with the right users.", color: "from-[#8B5CF6] to-[#A78BFA]", to: "/solutions/sharepoint-security" },
              { icon: Zap, title: "Business Process Automation", desc: "Power Automate and Power Apps for approvals, onboarding and reporting, so your team spends less time on manual work.", color: "from-[#FFD700] to-[#F0C800]", to: "/solutions/power-automate-workflows" },
              { icon: CheckCircle, title: "Managed 365 Governance", desc: "Ongoing administration, access reviews, license optimization and configuration-drift monitoring with a quarterly roadmap.", color: "from-[#06B6D4] to-[#0891B2]", to: "/solutions/managed-365" },
              { icon: Headphones, title: "Global Help Desk", desc: "Tier 1 and Tier 2 remote IT support for employees in any country, with clear SLAs and reporting.", color: "from-[#8B5CF6] to-[#A78BFA]", to: "/global-help-desk" },
            ].map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ delay: (i % 3) * 0.07, duration: 0.45 }}
              >
                <Link to={item.to} className="glass-card p-7 md:p-8 h-full group cursor-pointer block">
                  <motion.div
                    className={`w-12 h-12 rounded-xl bg-gradient-to-br ${item.color} flex items-center justify-center mb-6 shadow-lg`}
                    whileHover={{ scale: 1.15, rotate: 5 }}
                    transition={{ type: 'spring', stiffness: 400, damping: 15 }}
                  >
                    <item.icon size={24} className="text-white" />
                  </motion.div>
                  <h3 className="text-lg md:text-xl font-bold text-foreground font-heading mb-3">{item.title}</h3>
                  <p className="text-sm md:text-base text-muted-foreground leading-relaxed">{item.desc}</p>
                  <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-[#06B6D4]">Learn more<ArrowRight size={15} className="transition-transform group-hover:translate-x-1" aria-hidden="true" /></span>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ──── Testimonials ──── */}
      <Testimonials />

      <ShowcaseTeaser />
      <MeetTheHive />

      {/* ──── Industries ──── */}
      <section className="relative py-20 md:py-28">
        <div className="absolute inset-0 bg-[#121519]/50 opacity-0 dark:opacity-100" />
        <div className="absolute inset-0 bg-[#F1F5F9]/70 dark:opacity-0 opacity-100" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div className="text-center mb-12" initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}>
            <span className="inline-block text-xs uppercase tracking-widest text-[#FFD700] font-semibold mb-3">Industries</span>
            <h2 className="text-display-sm font-heading text-foreground mb-4">Built for regulated and service-heavy teams</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">Organizations that run on Microsoft 365, handle sensitive client data, and need IT that works across offices and countries.</p>
          </motion.div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
            {[
              { icon: Briefcase, name: "Professional services" },
              { icon: Landmark, name: "Financial services & insurance" },
              { icon: HeartPulse, name: "Healthcare & health services", to: "/industries/healthcare" },
              { icon: Scale, name: "Legal & accounting firms" },
              { icon: Building2, name: "Property management" },
              { icon: Store, name: "Multi-location service businesses" },
              { icon: GraduationCap, name: "Education & academies", to: "/industries/education" },
              { icon: Cpu, name: "Technology & SaaS companies" },
            ].map(({ icon: Icon, name, to }) => {
              const body = <><Icon size={22} className="text-[#06B6D4]" aria-hidden="true" /><h3 className="text-sm md:text-base font-bold text-foreground font-heading">{name}{to && <ArrowRight size={15} className="ml-1.5 inline text-[#06B6D4]" aria-hidden="true" />}</h3></>;
              const cls = 'glass-card p-5 md:p-6 flex flex-col gap-3';
              return to ? <Link key={name} to={to} className={cls}>{body}</Link> : <div key={name} className={cls}>{body}</div>;
            })}
          </div>
        </div>
      </section>


      <TrustSignals />

      {/* ──── Products we built ──── */}
      <ProductShowcase />

      {/* ──── Pricing ──── */}
      <section className="relative py-20 md:py-28 overflow-hidden" id="pricing">
        <div className="absolute inset-0 bg-[#0C0E11]/50 dark:bg-[#0C0E11]/50 backdrop-blur-sm opacity-0 dark:opacity-100 pointer-events-none z-0" />
        <div className="absolute inset-0 bg-white/60 backdrop-blur-sm dark:opacity-0 opacity-100 pointer-events-none z-0" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div className="text-center mb-16" initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}>
            <h2 className="text-display-sm font-heading text-foreground mb-4">Plans and pricing</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto mb-8">Support, security and automation for Microsoft 365, sized to your team. Working hours are Monday to Friday, 9am to 6pm US Eastern.</p>

            <div className="inline-flex rounded-full border border-border bg-background p-1" role="group" aria-label="Billing period">
              {[['monthly', 'Monthly'], ['annual', 'Annual, save 20%']].map(([id, label]) => (
                <button key={id} type="button" onClick={() => setBillingCycle(id)} aria-pressed={billingCycle === id}
                  className={`rounded-full px-5 py-2 text-sm font-semibold transition-colors ${billingCycle === id ? 'bg-[#FFD700] text-[#0C0E11]' : 'text-muted-foreground hover:text-foreground'}`}>{label}</button>
              ))}
            </div>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
            {pricingPlans.map((plan, i) => (
              <motion.div key={i} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-30px' }} transition={{ delay: i * 0.08, duration: 0.5 }}>
                <PricingCard plan={plan} billingCycle={billingCycle} featured={plan.isPopular} />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ──── FAQ ──── */}
      <section className="relative py-20 md:py-28">
        <div className="absolute inset-0 bg-[#121519]/50 dark:bg-[#121519]/50 backdrop-blur-sm opacity-0 dark:opacity-100" />
        <div className="absolute inset-0 bg-[#F1F5F9]/70 backdrop-blur-sm dark:opacity-0 opacity-100" />
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div className="text-center mb-16" initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}>
            <h2 className="text-display-sm font-heading text-foreground mb-4">Frequently Asked Questions</h2>
          </motion.div>
          <div className="space-y-4">
            {faqs.map((faq, i) => (
              <motion.div key={i} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.05, duration: 0.4 }}>
                <details className="glass-card faq-accent-bar group" name="home-faq">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 p-6 font-heading font-bold text-foreground [&::-webkit-details-marker]:hidden">
                    {faq.q}
                    <ChevronDown className="shrink-0 text-muted-foreground transition-transform duration-300 group-open:rotate-180" size={18} aria-hidden="true" />
                  </summary>
                  <p className="-mt-2 px-6 pb-6 text-sm leading-relaxed text-muted-foreground md:text-base">{faq.a}</p>
                </details>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8"><NewsletterSignup variant="band" source="/" /></div>

      {/* ──── CTA Strip ──── */}
      <section className="relative py-16 md:py-20 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-[#FFD700] via-[#F0C800] to-[#FFD700]" />
        <div className="absolute inset-0 shimmer-overlay" />
        <div className="max-w-7xl mx-auto px-4 flex flex-col md:flex-row items-center justify-between gap-8 text-center md:text-left relative z-10">
          <div>
            <h2 className="text-2xl md:text-3xl font-extrabold text-[#0C0E11] font-heading mb-2">Ready to secure and simplify Microsoft 365?</h2>
            <p className="text-[#0C0E11]/70 font-medium">Get a free 30-minute assessment and a roadmap for your environment.</p>
          </div>
          <MagneticButton strength={10}>
            <Button asChild className="w-full md:w-auto bg-[#0C0E11] text-white hover:bg-[#121519] text-lg px-8 py-6 rounded-full shadow-2xl shadow-black/30 transition-all duration-300 hover:-translate-y-1 font-semibold" onClick={() => UHAnalytics.trackClick('book_demo', 'footer_cta')}>
              <Link to="/book-demo">
                Get Your IT Roadmap
              </Link>
            </Button>
          </MagneticButton>
        </div>
      </section>
    </>
  );
};

export default HomePage;