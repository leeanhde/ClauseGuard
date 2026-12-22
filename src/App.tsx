import { useEffect, useState } from 'react';
import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { Navbar } from './components/Navbar.tsx';
import { Footer } from './components/Footer.tsx';
import { HomePage } from './pages/HomePage.tsx';
import { TermsPage } from './pages/TermsPage.tsx';
import { PrivacyPage } from './pages/PrivacyPage.tsx';
import { RefundPage } from './pages/RefundPage.tsx';
import { ClauseDirectoryPage } from './pages/ClauseDirectoryPage.tsx';
import { ClauseGuidePage } from './pages/ClauseGuidePage.tsx';
import { useTheme } from './hooks/useTheme.ts';

function ScrollToTop() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (hash) {
      const el = document.getElementById(hash.slice(1));
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' });
        return;
      }
    }
    window.scrollTo({ top: 0 });
  }, [pathname, hash]);
  return null;
}

export default function App() {
  const [demoTriggerNonce, setDemoTriggerNonce] = useState(0);
  const { theme, toggleTheme } = useTheme();

  return (
    <BrowserRouter>
      <ScrollToTop />
      <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900 dark:bg-slate-950 dark:text-slate-100 transition-colors duration-200">
        <Navbar
          theme={theme}
          onToggleTheme={toggleTheme}
          onTriggerDemo={() => setDemoTriggerNonce((n) => n + 1)}
        />
        <div className="flex-1">
          <Routes>
            <Route path="/" element={<HomePage demoTriggerNonce={demoTriggerNonce} />} />
            <Route path="/terms" element={<TermsPage />} />
            <Route path="/privacy" element={<PrivacyPage />} />
            <Route path="/refund" element={<RefundPage />} />
            <Route path="/clauses" element={<ClauseDirectoryPage />} />
            <Route path="/clauses/:slug" element={<ClauseGuidePage />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </div>
        <Footer />
      </div>
    </BrowserRouter>
  );
}
