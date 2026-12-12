import React from 'react';
import { createRoot } from 'react-dom/client';
import App from '@/App';
import '@/index.css';

const rootElement = document.getElementById('root');

// The HTML inside #root (from scripts/build-seo-pages.mjs or scripts/prerender.mjs) is there for
// search engines and for the first paint. Parts of the app differ on every load (animated guides,
// dates, the 3D scene), so hydrating fails and React throws that markup away anyway.
// Rendering from scratch does the same thing without the hydration errors.
createRoot(rootElement).render(<App />);
