import React from 'react';
import { Helmet } from 'react-helmet';
import { SITE, absoluteUrl } from '@/content/seo/site';

// Title, description, Open Graph and JSON-LD for one page. The canonical link comes from CanonicalURL.
const SeoHead = ({ title, description, path, type = 'website', schemas = [], noindex = false }) => (
  <Helmet>
    <title>{title}</title>
    <meta name="description" content={description} />
    {noindex && <meta name="robots" content="noindex, follow" />}
    <meta property="og:title" content={title} />
    <meta property="og:description" content={description} />
    <meta property="og:type" content={type} />
    <meta property="og:url" content={absoluteUrl(path)} />
    <meta property="og:image" content={SITE.ogImage} />
    <meta name="twitter:title" content={title} />
    <meta name="twitter:description" content={description} />
    {schemas.filter(Boolean).map((s, i) => (
      <script key={i} type="application/ld+json">{JSON.stringify(s)}</script>
    ))}
  </Helmet>
);

export default SeoHead;
