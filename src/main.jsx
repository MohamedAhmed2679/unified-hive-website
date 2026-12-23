import React from 'react';
import { createRoot } from 'react-dom/client';
import App from '@/App';
import { preload, preloadOnIntent } from '@/lib/pages';
import '@/index.css';

const rootElement = document.getElementById('root');

// The HTML already inside #root is the pre-built page, so visitors see content at once. Parts of the app
// differ on every load (guides, dates, the 3D scene), so React renders fresh instead of hydrating. It waits
// until this page's code is ready, so the visible page is swapped in one step with no spinner in between.
const start = () => { createRoot(rootElement).render(<App />); preloadOnIntent(); };
Promise.race([preload(window.location.pathname), new Promise((r) => setTimeout(r, 5000))]).then(start, start);
