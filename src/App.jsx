import React from 'react';
import { BrowserRouter as Router } from 'react-router-dom';
import { Helmet } from 'react-helmet';
import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';
import CookieNotice from '@/components/CookieNotice';
import HexChat from '@/components/HexChat';
import AIChatWidget from '@/components/AIChatWidget';
import MagicShareMenu from '@/components/MagicShareMenu';
import HiveGuide from '@/components/HiveGuide';
import { Toaster } from '@/components/ui/toaster';
import ScrollToTop from '@/components/ScrollToTop';
import { ThemeProvider } from '@/contexts/ThemeContext';
import MeshBackground from '@/components/MeshBackground';
import AnimatedRoutes from '@/AnimatedRoutes';
import CanonicalURL from '@/components/CanonicalURL';
import { usePageTracking } from '@/lib/analytics';

const AnalyticsWrapper = ({ children }) => {
  usePageTracking();
  return children;
};

function App() {
  return (
    <ThemeProvider>
        <Router>
          <Helmet>
            <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=5.0" />
          </Helmet>

          <AnalyticsWrapper>
            <ScrollToTop />
            <CanonicalURL />
            <MeshBackground />

            <div className="min-h-screen flex flex-col w-full overflow-x-hidden relative" style={{ zIndex: 1 }}>
              <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[10000] focus:rounded-lg focus:bg-[#FFD700] focus:px-4 focus:py-2 focus:font-bold focus:text-[#0C0E11]">Skip to content</a>
              <Navigation />
              <main id="main" tabIndex={-1} className="flex-grow w-full focus:outline-none">
                <AnimatedRoutes />
              </main>
              <Footer />
              <div className="cookie-banner">
                <CookieNotice />
              </div>
              <HexChat />
              <AIChatWidget />
              <MagicShareMenu />
              <HiveGuide />
              <Toaster />
            </div>
          </AnalyticsWrapper>

        </Router>
    </ThemeProvider>
  );
}

export default App;