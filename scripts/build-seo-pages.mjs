/**
 * Static SEO pages for the Unified Hive SPA.
 *
 * Runs after `vite build`, before scripts/prerender.mjs. Needs no browser.
 *
 * For every public route it writes dist/<route>/index.html with that route's own <title>,
 * meta description, canonical link, Open Graph tags and JSON-LD, so search engines and link
 * previews see the right page even before JavaScript runs. Service pages, industry pages and
 * blog posts also get their full text in the HTML. The tags carry data-react-helmet so
 * react-helmet takes them over on load instead of adding duplicates, and the root div carries
 * data-seo-static so src/main.jsx renders fresh instead of hydrating.
 *
 * Also writes dist/sitemap.xml. Run with --sitemap-only to refresh public/sitemap.xml only.
 */

import { readFileSync, writeFileSync, mkdirSync, existsSync, readdirSync } from 'fs';
import { join, dirname } from 'path';
import { fileURLToPath } from 'url';
import {
  SITE, absoluteUrl, tokenizeInline, landingPages, blogPosts, linkCard,
  serviceSchema, faqSchema, breadcrumbSchema, articleSchema, blogSchema, formatDate, readMinutes,
} from '../src/content/seo/index.js';
import { allSolutions } from '../src/data/solutionsData.js';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const DIST = join(ROOT, 'dist');
const TODAY = new Date().toISOString().slice(0, 10);
const SITEMAP_ONLY = process.argv.includes('--sitemap-only');

const esc = (s = '') => String(s)
  .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

// ─── Existing React pages: read title and description from their <Helmet> blocks ───
const EXISTING = [
  ['/solutions', 'SolutionsPage', 0.9], ['/about', 'AboutPage', 0.7], ['/contact', 'ContactPage', 0.7],
  ['/book-demo', 'BookDemoPage', 0.8], ['/approach', 'ApproachPage', 0.6], ['/outcomes', 'OutcomesPage', 0.6],
  ['/products', 'ProductsPage', 0.6], ['/support', 'SupportPage', 0.6], ['/global-help-desk', 'GlobalHelpDeskPage', 0.9],
  ['/trust-center', 'TrustCenterPage', 0.5], ['/pricing-engage', 'PricingEngagePage', 0.6],
  ['/updates', 'UpdatesPage', 0.6], ['/showcase', 'ShowcasePage', 0.7],
  ['/privacy', 'PrivacyPolicyPage', 0.2], ['/terms', 'TermsOfServicePage', 0.2], ['/cookies', 'CookiePolicyPage', 0.2],
];

function helmetMeta(component) {
  const src = readFileSync(join(ROOT, 'src/pages', `${component}.jsx`), 'utf8');
  const title = src.match(/<title>([^<{]+)<\/title>/) || src.match(/<SeoHead[^>]*\stitle="([^"]+)"/);
  const desc = src.match(/<meta\s+name="description"\s*content="([^"]+)"/) || src.match(/<SeoHead[^>]*\sdescription="([^"]+)"/);
  return { title: title && title[1].trim(), description: desc && desc[1].trim() };
}

// ─── HTML for content blocks ───
function inline(text) {
  return tokenizeInline(text).map((t) => {
    if (t.type === 'text') return esc(t.value);
    const ext = !t.href.startsWith('/');
    return `<a href="${esc(t.href)}"${ext ? ' target="_blank" rel="noopener noreferrer"' : ''}>${esc(t.label)}</a>`;
  }).join('');
}

function blocksHtml(blocks = []) {
  return blocks.map((b) => {
    if (b.h2) return `<h2>${esc(b.h2)}</h2>`;
    if (b.h3) return `<h3>${esc(b.h3)}</h3>`;
    if (b.p) return `<p>${inline(b.p)}</p>`;
    if (b.chat) return b.chat.map((l) => `<p><strong>${l.who === 'hex' ? 'Hex' : 'Buzz'}:</strong> ${esc(l.text)}</p>`).join('');
    if (b.img) return `<figure><img src="${esc(b.img)}" alt="${esc(b.alt)}" width="${b.w}" height="${b.h}"><figcaption>${esc(b.caption)}</figcaption></figure>`;
    if (b.table) return `<table><thead><tr>${b.table.head.map((h) => `<th>${esc(h)}</th>`).join('')}</tr></thead><tbody>${b.table.rows.map((r) => `<tr>${r.map((c) => `<td>${inline(c)}</td>`).join('')}</tr>`).join('')}</tbody></table>`;
    if (b.ul) return `<ul>${b.ul.map((i) => `<li>${inline(i)}</li>`).join('')}</ul>`;
    if (b.ol) return `<ol>${b.ol.map((i) => `<li>${inline(i)}</li>`).join('')}</ol>`;
    return '';
  }).join('\n');
}

const faqHtml = (faqs = []) => (faqs.length
  ? `<section><h2>Frequently asked questions</h2>${faqs.map((f) => `<h3>${esc(f.q)}</h3><p>${inline(f.a)}</p>`).join('')}</section>`
  : '');

function relatedHtml(paths = []) {
  const cards = paths.map(linkCard).filter(Boolean);
  if (!cards.length) return '';
  return `<section><h2>Related reading</h2><ul>${cards.map((c) => `<li><a href="${c.path}">${esc(c.title)}</a> - ${esc(c.summary)}</li>`).join('')}</ul></section>`;
}

const ctaHtml = `<section><h2>Talk to the Hive</h2><p>Book a free 30-minute call: <a href="/book-demo">book a call</a>, or phone <a href="tel:+19035005770">${SITE.phoneDisplay}</a>.</p></section>`;

const shell = (inner) => `<div class="seo-static max-w-3xl mx-auto px-4 py-24">
<nav aria-label="Main"><a href="/">Unified Hive</a> | <a href="/services">Services</a> | <a href="/solutions">Solutions</a> | <a href="/blog">Blog</a> | <a href="/contact">Contact</a></nav>
<main>${inner}</main>
</div>`;

// ─── Page list ───
function buildPages() {
  const pages = [];

  for (const [path, component, priority] of EXISTING) {
    const m = helmetMeta(component);
    if (!m.title || !m.description) continue;
    pages.push({ path, ...m, priority, changefreq: 'monthly' });
  }

  for (const s of allSolutions) {
    pages.push({
      path: `/solutions/${s.slug}`,
      title: `${s.title} | Unified Hive Consulting`,
      description: s.summary,
      body: shell(`<p><a href="/">Home</a> / <a href="/solutions">Solutions</a></p><h1>${esc(s.title)}</h1><p>${esc(s.subtitle || '')}</p><p>${esc(s.summary)}</p>
${(s.features || []).length ? `<h2>What's included</h2><ul>${s.features.map((f) => `<li>${esc(f)}</li>`).join('')}</ul>` : ''}
${(s.deliverables || []).length ? `<h2>Key deliverables</h2><ul>${s.deliverables.map((f) => `<li>${esc(typeof f === 'string' ? f : f.title || '')}</li>`).join('')}</ul>` : ''}
${(s.business_outcomes || []).length ? `<h2>Business outcomes</h2><ul>${s.business_outcomes.map((f) => `<li>${esc(typeof f === 'string' ? f : f.title || f.metric || '')}</li>`).join('')}</ul>` : ''}
<p><a href="/book-demo">Book a free consultation</a></p>`),
      priority: 0.7,
      changefreq: 'monthly',
      schemas: [{
        '@context': 'https://schema.org', '@type': 'Service', serviceType: s.title, description: s.summary,
        url: absoluteUrl(`/solutions/${s.slug}`), provider: { '@type': 'Organization', name: SITE.name, url: SITE.url }, areaServed: 'Worldwide',
      }],
    });
  }

  pages.push({
    path: '/services',
    title: 'Microsoft 365, Intune & IT Services | Unified Hive',
    description: 'Unified Hive services: free GoDaddy to Microsoft 365 migration, managed Intune, Microsoft 365 support and security, Power Platform apps, and web and app development.',
    priority: 0.9,
    changefreq: 'monthly',
    schemas: [breadcrumbSchema([{ name: 'Home', path: '/' }, { name: 'Services', path: '/services' }])],
    body: shell(`<h1>Microsoft 365, device management and IT services</h1>
<p>Unified Hive is a remote-first IT partner for small and growing businesses in the US, the UK and Europe, Australia and the Gulf. Our work is led by a cloud solution architect with about 10 years of Microsoft experience.</p>
<h2>Services and industries</h2><ul>${landingPages.map((p) => `<li><a href="${p.path}">${esc(p.navTitle)}</a> - ${esc(p.metaDescription)}</li>`).join('')}</ul>${ctaHtml}`),
  });

  for (const p of landingPages) {
    const sectionLabel = p.section === 'industries' ? 'Industries' : 'Services';
    pages.push({
      path: p.path,
      title: p.metaTitle,
      description: p.metaDescription,
      priority: p.slug === 'godaddy-microsoft-365-migration' ? 1.0 : 0.9,
      changefreq: 'monthly',
      schemas: [serviceSchema(p), faqSchema(p.faqs), breadcrumbSchema([
        { name: 'Home', path: '/' }, { name: sectionLabel, path: '/services' }, { name: p.navTitle, path: p.path },
      ])],
      body: shell(`<p><a href="/">Home</a> / <a href="/services">${sectionLabel}</a></p>
<p>${esc(p.eyebrow)}</p><h1>${esc(p.title)}</h1><p>${esc(p.intro)}</p>
${p.highlights ? `<ul>${p.highlights.map((h) => `<li>${esc(h)}</li>`).join('')}</ul>` : ''}
${blocksHtml(p.body)}${faqHtml(p.faqs)}${relatedHtml(p.related)}${ctaHtml}`),
    });
  }

  pages.push({
    path: '/blog',
    title: 'Microsoft 365, Intune & IT Guides for Small Business | Unified Hive Blog',
    description: 'Practical guides on leaving GoDaddy\'s Microsoft 365, Intune and Autopilot, Microsoft 365 security, Power Automate and IT support for small and growing businesses.',
    priority: 0.8,
    changefreq: 'weekly',
    schemas: [blogSchema(blogPosts), breadcrumbSchema([{ name: 'Home', path: '/' }, { name: 'Blog', path: '/blog' }])],
    body: shell(`<h1>Microsoft 365 and IT guides</h1><p>Plain-English advice on Microsoft 365, Intune, security and automation for small and growing businesses.</p>
${blogPosts.map((b) => `<article><h2><a href="${b.path}">${esc(b.title)}</a></h2><p>${esc(b.category)} · ${formatDate(b.date)}</p><p>${esc(b.excerpt)}</p></article>`).join('\n')}`),
  });

  for (const b of blogPosts) {
    pages.push({
      path: b.path,
      title: b.metaTitle,
      description: b.metaDescription,
      type: 'article',
      lastmod: b.updated || b.date,
      priority: 0.7,
      changefreq: 'monthly',
      schemas: [articleSchema(b), faqSchema(b.faqs), breadcrumbSchema([
        { name: 'Home', path: '/' }, { name: 'Blog', path: '/blog' }, { name: b.title, path: b.path },
      ])],
      body: shell(`<p><a href="/">Home</a> / <a href="/blog">Blog</a></p><p>${esc(b.category)}</p>
<article><h1>${esc(b.title)}</h1><p>By the Unified Hive team · <time datetime="${b.date}">${formatDate(b.date)}</time> · ${readMinutes(b.body)} min read</p>
${blocksHtml(b.body)}${faqHtml(b.faqs)}</article>${relatedHtml(b.related)}${ctaHtml}`),
    });
  }

  return pages;
}

// ─── Head rewriting ───
const DEFAULT_TAGS = [
  /<title>[\s\S]*?<\/title>\s*/i,
  /<meta\s+name="description"[^>]*>\s*/i,
  /<meta\s+name="keywords"[^>]*>\s*/i,
  /<meta\s+property="og:title"[^>]*>\s*/i,
  /<meta\s+property="og:description"[^>]*>\s*/i,
  /<meta\s+property="og:type"[^>]*>\s*/i,
  /<meta\s+property="og:url"[^>]*>\s*/i,
  /<meta\s+name="twitter:title"[^>]*>\s*/i,
  /<meta\s+name="twitter:description"[^>]*>\s*/i,
];

function renderPage(template, page) {
  let html = template;
  for (const re of DEFAULT_TAGS) html = html.replace(re, '');
  const url = absoluteUrl(page.path);
  const h = 'data-react-helmet="true"';
  const head = [
    `<title ${h}>${esc(page.title)}</title>`,
    `<meta ${h} name="description" content="${esc(page.description)}" />`,
    `<link ${h} rel="canonical" href="${url}" />`,
    `<meta ${h} property="og:title" content="${esc(page.title)}" />`,
    `<meta ${h} property="og:description" content="${esc(page.description)}" />`,
    `<meta ${h} property="og:type" content="${page.type || 'website'}" />`,
    `<meta ${h} property="og:url" content="${url}" />`,
    `<meta ${h} name="twitter:title" content="${esc(page.title)}" />`,
    `<meta ${h} name="twitter:description" content="${esc(page.description)}" />`,
    ...(page.schemas || []).filter(Boolean).map((s) => `<script ${h} type="application/ld+json">${JSON.stringify(s).replace(/</g, '\\u003c')}</script>`),
  ].join('\n    ');
  html = html.replace('</head>', `    ${head}\n  </head>`);
  if (page.body) {
    html = html.replace(/<div id="root"><\/div>/, `<div id="root" data-seo-static="1">${page.body}</div>`);
  }
  return html;
}

function sitemapXml(pages) {
  const urls = [{ path: '/', priority: 1.0, changefreq: 'weekly' }, ...pages];
  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map((p) => `  <url>
    <loc>${absoluteUrl(p.path)}</loc>
    <lastmod>${p.lastmod || TODAY}</lastmod>
    <changefreq>${p.changefreq}</changefreq>
    <priority>${p.priority.toFixed(1)}</priority>
  </url>`).join('\n')}
</urlset>
`;
}

function main() {
  const pages = buildPages();
  const sitemap = sitemapXml(pages);

  if (SITEMAP_ONLY) {
    writeFileSync(join(ROOT, 'public', 'sitemap.xml'), sitemap);
    console.log(`Wrote public/sitemap.xml with ${pages.length + 1} URLs`);
    return;
  }

  const templatePath = join(DIST, 'index.html');
  if (!existsSync(templatePath)) {
    console.error('dist/index.html not found. Run `vite build` first.');
    process.exit(1);
  }
  const template = readFileSync(templatePath, 'utf8');
  if (!template.includes('<div id="root"></div>')) {
    console.error('dist/index.html is not a clean Vite build (root div is not empty). Run `vite build` first.');
    process.exit(1);
  }

  for (const page of pages) {
    const dir = join(DIST, page.path);
    mkdirSync(dir, { recursive: true });
    writeFileSync(join(dir, 'index.html'), renderPage(template, page));
  }
  writeFileSync(join(DIST, 'sitemap.xml'), sitemap);
  const withBody = pages.filter((p) => p.body).length;
  console.log(`SEO pages: wrote ${pages.length} routes (${withBody} with full static text) and dist/sitemap.xml`);
}

main();

export { buildPages, renderPage, readdirSync };
