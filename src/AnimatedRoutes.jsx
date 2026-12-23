import React, { Suspense } from 'react';
import { Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import PageTransition from '@/components/PageTransition';
import { pages, ROUTES } from '@/lib/pages';

const MOVED = { '/method': '/approach', '/resources': '/approach#resources', '/industries': '/services', '/trust': '/trust-center', '/login': '/support', '/signup': '/contact', '/dashboard': '/support', '/case-studies/:slug': '/outcomes' };
const { NotFound } = pages;

const AnimatedRoutes = () => {
  const location = useLocation();
  return (
    <AnimatePresence mode="wait" initial={false}>
      <Suspense key={location.pathname} fallback={
        <div className="min-h-[80vh] flex items-center justify-center bg-transparent" role="status" aria-label="Loading page">
          <div className="w-10 h-10 rounded-full border-4 border-[#06B6D4]/20 border-t-[#06B6D4] animate-spin" />
        </div>
      }>
        <PageTransition>
          <Routes location={location}>
            {ROUTES.map(([path, name, props]) => { const Page = pages[name]; return <Route key={path} path={path} element={<Page {...props} />} />; })}
            {Object.entries(MOVED).map(([from, to]) => <Route key={from} path={from} element={<Navigate to={to} replace />} />)}
            <Route path="*" element={<NotFound />} />
          </Routes>
        </PageTransition>
      </Suspense>
    </AnimatePresence>
  );
};

export default AnimatedRoutes;
