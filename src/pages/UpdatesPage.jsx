import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Sparkles, BookOpen, Boxes, LifeBuoy, Film, Bot } from 'lucide-react';
import SeoHead from '@/components/seo/SeoHead';
import NewsletterSignup from '@/components/NewsletterSignup';

/* Newest first. Keep entries factual; link to the page where people can see the thing. */
export const UPDATES = [
  { date: '2026-12-22', tag: 'Proof of concept', icon: Boxes, title: 'Equipment register and purchase approvals in Microsoft Lists',
    text: 'Two more working demos: one shows who has which device and what renews next, the other handles purchase requests from question to decision.',
    link: { to: '/showcase#atlas', label: 'See the screens' } },
  { date: '2026-12-22', tag: 'Website', icon: Bot, title: 'Our guides are now animated',
    text: 'Every step-by-step guide plays like slides. Hex moves through the menus and points at what to click. Prefer reading? Switch any guide to a list.',
    link: { to: '/blog/mfa-for-everyone-with-conditional-access', label: 'Try one' } },
  { date: '2026-12-22', tag: 'Proof of concept', icon: Boxes, title: 'A policy library built in SharePoint',
    text: "See how we handle drafts, approvals and review dates in one SharePoint library, how we tested it and what's still missing.",
    link: { to: '/blog/sharepoint-policy-library-proof-of-concept', label: 'Read how we built it' } },
  { date: '2026-12-21', tag: 'Blog', icon: BookOpen, title: '40 new Microsoft 365 guides with Hex and Buzz',
    text: 'Twenty short guides and twenty full setup walkthroughs are now on the blog: Conditional Access, Intune, Copilot readiness, Purview, Defender for Business, Teams Phone, Power Platform and licence clean-up. Each one has the click path, what licence you need, how to check it worked and how to roll back.',
    link: { to: '/blog', label: 'Read the guides' } },
  { date: '2026-12-21', tag: 'Proof of concept', icon: Boxes, title: 'Nexus and UnifiedHive Helpdesk previews',
    text: 'See real screens from two platforms we are building in-house: Nexus, our sales-to-delivery ERP, and UnifiedHive Helpdesk, a ticketing system that runs inside a Microsoft 365 tenant.',
    link: { to: '/showcase', label: 'See the previews' } },
  { date: '2026-12-15', tag: 'Platform', icon: Sparkles, title: 'Nexus is live on its own address',
    text: 'Nexus moved to nexus.unifiedhive.com. Version 0.43.0 focuses on sales and delivery: capture leads, prepare quotes and track follow-ups, even offline, then sync when you reconnect.',
    link: { href: 'https://nexus.unifiedhive.com/', label: 'Open Nexus (staff sign-in)' } },
  { date: '2026-11-28', tag: 'Website', icon: Bot, title: 'Meet Hex and Buzz, now in 3D',
    text: 'Our two guides fly around the site, give a one-minute tour and react when you drag them. Buzz also answers questions in the chat as our AI assistant.',
    link: { to: '/about#meet-the-hive', label: 'Meet them' } },
  { date: '2026-11-27', tag: 'Support', icon: LifeBuoy, title: 'New support page and ticket form',
    text: 'Existing clients can open a ticket from the website, choose a priority, and get a reference number straight away. Tickets go to support@unifiedhive.com.',
    link: { to: '/support', label: 'Get support' } },
  { date: '2027-02-15', tag: 'Coming soon', icon: Film, title: 'The All in One Hive video series',
    text: 'From February 2027 we release one video a week: marketing films, 60-second guides and full setup walkthroughs with Hex and Buzz. Subscribe to the Hive Brief to get each one first.',
    upcoming: true },
];

const fmt = (d) => new Date(`${d}T12:00:00Z`).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' });

const UpdatesPage = () => {
  const upcoming = UPDATES.filter((u) => u.upcoming);
  const past = UPDATES.filter((u) => !u.upcoming);
  const Item = ({ u }) => {
    const Icon = u.icon;
    return (
      <li className="relative pl-12">
        <span className={`absolute left-0 top-1 grid h-8 w-8 place-items-center rounded-full ${u.upcoming ? 'bg-[#06B6D4]/15 text-[#06B6D4]' : 'bg-[#FFD700]/15 text-[#B45309] dark:text-[#FFD700]'}`}><Icon size={16} aria-hidden="true" /></span>
        <div className="flex flex-wrap items-center gap-3 text-xs">
          <span className="font-semibold uppercase tracking-wider text-[#06B6D4]">{u.tag}</span>
          <time dateTime={u.date} className="text-muted-foreground">{fmt(u.date)}</time>
        </div>
        <h3 className="mt-1 text-xl font-bold font-heading text-foreground">{u.title}</h3>
        <p className="mt-2 text-muted-foreground">{u.text}</p>
        {u.link && (u.link.to
          ? <Link to={u.link.to} className="mt-3 inline-flex items-center gap-1 text-sm font-semibold text-[#B45309] hover:underline dark:text-[#FFD700]">{u.link.label}<ArrowRight size={14} aria-hidden="true" /></Link>
          : <a href={u.link.href} target="_blank" rel="noopener noreferrer" className="mt-3 inline-flex items-center gap-1 text-sm font-semibold text-[#B45309] hover:underline dark:text-[#FFD700]">{u.link.label}<ArrowRight size={14} aria-hidden="true" /></a>)}
      </li>
    );
  };
  return (
    <>
      <SeoHead title="Updates and news | Unified Hive" description="What's new at Unified Hive: new Microsoft 365 guides, product previews of Nexus and UnifiedHive Helpdesk, website features and the Hive Brief newsletter." path="/updates" />
      <div className="pt-20">
        <section className="px-4 pb-10 pt-16 text-center sm:px-6 lg:px-8">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#06B6D4]">Updates</p>
          <h1 className="mx-auto mt-3 max-w-3xl text-4xl font-extrabold font-heading text-foreground md:text-5xl">What's new in the hive</h1>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-muted-foreground">New guides, product previews and changes to how we work with you.</p>
        </section>
        <div className="mx-auto grid max-w-6xl gap-12 px-4 pb-20 sm:px-6 lg:grid-cols-[minmax(0,1fr)_340px] lg:px-8">
          <div className="min-w-0">
            {upcoming.length > 0 && (<>
              <h2 className="mb-6 text-sm font-bold uppercase tracking-wider text-muted-foreground">Coming up</h2>
              <ol className="mb-12 space-y-8 border-l border-border pl-0">{upcoming.map((u) => <Item key={u.title} u={u} />)}</ol>
            </>)}
            <h2 className="mb-6 text-sm font-bold uppercase tracking-wider text-muted-foreground">Latest</h2>
            <ol className="space-y-10">{past.map((u) => <Item key={u.title} u={u} />)}</ol>
          </div>
          <aside className="lg:sticky lg:top-28 lg:self-start"><NewsletterSignup source="/updates" /></aside>
        </div>
      </div>
    </>
  );
};

export default UpdatesPage;
