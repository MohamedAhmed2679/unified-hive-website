// Shared SEO settings and helpers. Plain JavaScript (no JSX, no path aliases) so the
// React app and the Node build script (scripts/build-seo-pages.mjs) can both import it.

export const SITE = {
  name: 'Unified Hive',
  url: 'https://www.unifiedhive.com',
  logo: 'https://horizons-cdn.hostinger.com/3d5f6b13-c880-47b3-8cfb-48f3d18da893/65a7b1a51649e52a56ad0d3c553b286e.png',
  ogImage: 'https://www.unifiedhive.com/og/default.jpg',
  blogImage: 'https://www.unifiedhive.com/og/blog.jpg',
  email: 'info@unifiedhive.com',
  phone: '+19035005770',
  phoneDisplay: '+1 903 500 5770',
  slogan: 'Build, Automate, Secure, Manage. All in One Hive',
  areaServed: [
    'United States', 'United Kingdom', 'Germany', 'European Union', 'Australia',
    'United Arab Emirates', 'Saudi Arabia', 'Qatar', 'Kuwait',
  ],
};

export const absoluteUrl = (path = '/') =>
  path === '/' ? `${SITE.url}/` : `${SITE.url}${path.startsWith('/') ? path : `/${path}`}`.replace(/\/+$/, '');

// Splits text containing [label](/path) links into tokens.
export function tokenizeInline(text) {
  const tokens = [];
  const re = /\[([^\]]+)\]\(([^)\s]+)\)/g;
  let last = 0;
  let m;
  while ((m = re.exec(text)) !== null) {
    if (m.index > last) tokens.push({ type: 'text', value: text.slice(last, m.index) });
    tokens.push({ type: 'link', label: m[1], href: m[2] });
    last = m.index + m[0].length;
  }
  if (last < text.length) tokens.push({ type: 'text', value: text.slice(last) });
  return tokens;
}

export const stripLinks = (text) => text.replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, '$1');

export function wordCount(blocks = []) {
  return blocks.reduce((n, b) => {
    const parts = b.p || b.h2 || b.h3 || b.caption || (b.chat || []).map((l) => l.text).join(' ') || (b.table ? b.table.rows.flat().join(' ') : '') || (b.ul || b.ol || []).join(' ');
    return n + stripLinks(String(parts)).split(/\s+/).filter(Boolean).length;
  }, 0);
}

const providerRef = { '@type': 'Organization', name: SITE.name, url: SITE.url, logo: SITE.logo };

export function breadcrumbSchema(items) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((it, i) => ({
      '@type': 'ListItem', position: i + 1, name: it.name, item: absoluteUrl(it.path),
    })),
  };
}

export function faqSchema(faqs = []) {
  if (!faqs.length) return null;
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((f) => ({
      '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: stripLinks(f.a) },
    })),
  };
}

export function serviceSchema(page) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: page.title,
    serviceType: page.serviceType || page.navTitle,
    description: page.metaDescription,
    url: absoluteUrl(page.path),
    provider: providerRef,
    areaServed: SITE.areaServed.map((name) => ({ '@type': 'Place', name })),
    ...(page.audience ? { audience: { '@type': 'Audience', audienceType: page.audience } } : {}),
  };
}

export function articleSchema(post) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: post.title,
    description: post.metaDescription,
    datePublished: post.date,
    dateModified: post.updated || post.date,
    mainEntityOfPage: absoluteUrl(post.path),
    image: post.image || (post.series ? SITE.blogImage : SITE.ogImage),
    author: providerRef,
    publisher: providerRef,
    keywords: (post.keywords || []).join(', '),
    articleSection: post.category,
    wordCount: wordCount(post.body),
  };
}

export function blogSchema(posts) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Blog',
    name: 'Unified Hive Blog',
    url: absoluteUrl('/blog'),
    description: 'Practical guides on Microsoft 365, Intune, security, automation and IT support for small and growing businesses.',
    publisher: providerRef,
    blogPost: posts.map((p) => ({
      '@type': 'BlogPosting', headline: p.title, url: absoluteUrl(p.path), datePublished: p.date, description: p.metaDescription,
    })),
  };
}

export const formatDate = (iso) =>
  new Date(`${iso}T12:00:00Z`).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric', timeZone: 'UTC' });

export const readMinutes = (blocks) => Math.max(3, Math.round(wordCount(blocks) / 220));
