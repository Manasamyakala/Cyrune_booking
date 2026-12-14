import React, { useState, useCallback } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { MotionConfig } from 'framer-motion';
import { Layout } from './components/Layout';
import { MagicWandCursor } from './components/MagicWandCursor';
import { LogoIntroOverlay } from './components/LogoIntroOverlay';
import { HomePage } from './pages/HomePage';
import { HowItWorksPage } from './pages/HowItWorksPage';
import { CookiesPage } from './pages/CookiesPage';
import { IndustriesPage } from './pages/IndustriesPage';
import { PricingPage } from './pages/PricingPage';
import { AboutPage } from './pages/AboutPage';
import { BookDemoPage } from './pages/BookDemoPage';
import { PrivacyPage } from './pages/PrivacyPage';
import { TermsPage } from './pages/TermsPage';
import { NotFoundPage } from './pages/NotFoundPage';

export const App: React.FC = () => {
  const [introVisible, setIntroVisible] = useState(true);
  const closeIntro = useCallback(() => setIntroVisible(false), []);
  const replayIntro = useCallback(() => setIntroVisible(true), []);

  return (
    <MotionConfig reducedMotion="user">
      <MagicWandCursor />
      <LogoIntroOverlay visible={introVisible} onComplete={closeIntro} />
      <BrowserRouter>
        <Layout onLogoClick={replayIntro}>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/how-it-works" element={<HowItWorksPage />} />
            <Route path="/cookies" element={<CookiesPage />} />
            <Route path="/industries" element={<IndustriesPage />} />
            <Route path="/pricing" element={<PricingPage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/book-demo" element={<BookDemoPage />} />
            <Route path="/privacy" element={<PrivacyPage />} />
            <Route path="/terms" element={<TermsPage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </Layout>
      </BrowserRouter>
    </MotionConfig>
  );
};

export default App;
