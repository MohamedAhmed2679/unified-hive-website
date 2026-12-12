import React from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import App from '@/App';
import '@/index.css';

const rootElement = document.getElementById('root');

const app = <App />;

if (rootElement.hasChildNodes() && !rootElement.hasAttribute('data-seo-static')) {
  // Pre-rendered HTML from React (scripts/prerender.mjs) exists — hydrate (attach React to existing DOM)
  hydrateRoot(rootElement, app);
} else {
  // No pre-rendered HTML, or plain static SEO HTML from scripts/build-seo-pages.mjs — render from scratch
  createRoot(rootElement).render(app);
}