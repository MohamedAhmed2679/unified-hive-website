import React, { lazy, useState } from 'react';
import { hasPost, loadPost } from '@/content/seo/loadPost';

// A page that loads on demand, and shows instantly if it was fetched ahead of time.
const page = (load) => {
  let Ready = null;
  const Lazy = lazy(load);
  const Page = (props) => { const [C] = useState(() => Ready || Lazy); return React.createElement(C, props); };
  Page.preload = () => load().then((m) => { Ready = m.default; });
  return Page;
};

export const pages = {
  Home: page(() => import('@/pages/HomePage')),
  Solutions: page(() => import('@/pages/SolutionsPage')),
  Solution: page(() => import('@/pages/SolutionTemplate')),
  ServicesIndex: page(() => import('@/pages/ServicesIndexPage')),
  Landing: page(() => import('@/pages/LandingPage')),
  Products: page(() => import('@/pages/ProductsPage')),
  Support: page(() => import('@/pages/SupportPage')),
  Approach: page(() => import('@/pages/ApproachPage')),
  Outcomes: page(() => import('@/pages/OutcomesPage')),
  Pricing: page(() => import('@/pages/PricingEngagePage')),
  Guide: page(() => import('@/pages/GuideTemplate')),
  HelpDesk: page(() => import('@/pages/GlobalHelpDeskPage')),
  Trust: page(() => import('@/pages/TrustCenterPage')),
  About: page(() => import('@/pages/AboutPage')),
  Contact: page(() => import('@/pages/ContactPage')),
  BookDemo: page(() => import('@/pages/BookDemoPage')),
  Blog: page(() => import('@/pages/BlogPage')),
  BlogPost: page(() => import('@/pages/BlogPostPage')),
  Updates: page(() => import('@/pages/UpdatesPage')),
  Showcase: page(() => import('@/pages/ShowcasePage')),
  Privacy: page(() => import('@/pages/PrivacyPolicyPage')),
  Terms: page(() => import('@/pages/TermsOfServicePage')),
  Cookies: page(() => import('@/pages/CookiePolicyPage')),
  NotFound: page(() => import('@/pages/NotFoundPage')),
};

export const ROUTES = [
  ['/', 'Home'], ['/solutions', 'Solutions'], ['/solutions/:slug', 'Solution'], ['/services', 'ServicesIndex'],
  ['/services/:slug', 'Landing', { section: 'services' }], ['/industries/:slug', 'Landing', { section: 'industries' }],
  ['/products', 'Products'], ['/support', 'Support'], ['/approach', 'Approach'], ['/outcomes', 'Outcomes'], ['/pricing-engage', 'Pricing'],
  ['/resources/:slug', 'Guide'], ['/global-help-desk', 'HelpDesk'], ['/trust-center', 'Trust'], ['/about', 'About'], ['/contact', 'Contact'],
  ['/book-demo', 'BookDemo'], ['/blog', 'Blog'], ['/blog/:slug', 'BlogPost'], ['/updates', 'Updates'], ['/showcase', 'Showcase'],
  ['/privacy', 'Privacy'], ['/terms', 'Terms'], ['/cookies', 'Cookies'],
];

const MATCH = ROUTES.map(([path, name]) => [new RegExp(`^${path.replace(':slug', '([^/]+)')}/?$`), name]);
const done = new Map();

// Fetch the code (and the article text) for an address before it is opened.
export function preload(path) {
  if (!done.has(path)) {
    const hit = MATCH.find(([re]) => re.test(path));
    const slug = hit?.[1] === 'BlogPost' ? path.match(hit[0])[1] : null;
    const job = Promise.all([pages[hit ? hit[1] : 'NotFound'].preload(), slug && hasPost(slug) ? loadPost(slug) : null]);
    done.set(path, job);
    job.catch(() => done.delete(path));
  }
  return done.get(path);
}

// Start loading a page as soon as someone points at, touches or tabs to its link.
export function preloadOnIntent() {
  const onIntent = (e) => {
    const a = e.target.closest?.('a[href^="/"]');
    if (a && !a.target) preload(new URL(a.href).pathname).catch(() => {});
  };
  for (const type of ['pointerover', 'touchstart', 'focusin']) document.addEventListener(type, onIntent, { passive: true });
}
