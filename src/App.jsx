import React, { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import CustomCursor from './components/CustomCursor';
import ErrorBoundary from './components/ErrorBoundary';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import ScrollToTopButton from './components/ScrollToTopButton';
import MetaUpdater from './components/MetaUpdater';

import HomePage from './pages/HomePage';
import ProjectDetailPage from './pages/ProjectDetailPage';
import CommercialPage from './pages/CommercialPage';
import PlaygroundPage from './pages/PlaygroundPage';
import ExperimentsPage from './pages/ExperimentsPage';
import AboutPage from './pages/AboutPage';
import NotFoundPage from './pages/NotFoundPage';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

/* --- ROOT APP --- */
export default function App() {
  return (
    <ErrorBoundary>
      <Router>
        <ScrollToTop />
        <MetaUpdater />
        <div className="min-h-dvh bg-[#fafafa] text-[#171717] font-sans selection:bg-[#171717] selection:text-[#fafafa] flex flex-col">
          <Navbar />
          <main className="flex-grow">
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/project/:slug" element={<ProjectDetailPage />} />
              <Route path="/commercial" element={<CommercialPage />} />
              <Route path="/commercial-nda" element={<CommercialPage />} />
              <Route path="/playground" element={<PlaygroundPage />} />
              <Route path="/personal" element={<PlaygroundPage />} />
              <Route path="/experiments" element={<ExperimentsPage />} />
              <Route path="/about" element={<AboutPage />} />

              {/* Canonical Redirects for Legacy / Search Engine Indexing */}
              <Route path="/index.html" element={<Navigate to="/" replace />} />
              <Route path="/index" element={<Navigate to="/" replace />} />
              <Route path="/home" element={<Navigate to="/" replace />} />
              <Route path="/about.html" element={<Navigate to="/about" replace />} />
              <Route path="/commercial.html" element={<Navigate to="/commercial" replace />} />
              <Route path="/playground.html" element={<Navigate to="/playground" replace />} />
              <Route path="/experiments.html" element={<Navigate to="/experiments" replace />} />

              <Route path="*" element={<NotFoundPage />} />
            </Routes>
          </main>
          <Footer />
          <ScrollToTopButton />
          <CustomCursor />
        </div>
      </Router>
    </ErrorBoundary>
  );
}
