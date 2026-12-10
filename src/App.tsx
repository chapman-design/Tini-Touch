/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useCallback, useEffect, useRef, useState } from 'react';
import { AccessibilityModal } from './components/AccessibilityModal';
import { Footer } from './components/Footer';
import { Header, type PageRoute } from './components/Header';
import { HomePage } from './components/HomePage';
import { TreatmentsPage } from './components/TreatmentsPage';

export default function App() {
  const [currentPage, setCurrentPage] = useState<PageRoute>(() => {
    if (typeof window !== 'undefined') {
      const hash = window.location.hash.replace('#', '');
      if (hash === 'treatments' || hash === 'faq') {
        return 'treatments';
      }
    }
    return 'home';
  });

  const [a11yOpen, setA11yOpen] = useState(false);
  const [routeAnnouncement, setRouteAnnouncement] = useState('');
  const mainRef = useRef<HTMLElement>(null);

  const [largeText, setLargeText] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    return window.localStorage.getItem('tta_large_text') === 'true';
  });

  const [reduceMotion, setReduceMotion] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    return window.localStorage.getItem('tta_reduce_motion') === 'true';
  });

  useEffect(() => {
    document.documentElement.classList.toggle('a11y-large-text', largeText);
    window.localStorage.setItem('tta_large_text', String(largeText));
  }, [largeText]);

  useEffect(() => {
    document.documentElement.classList.toggle('a11y-reduce-motion', reduceMotion);
    window.localStorage.setItem('tta_reduce_motion', String(reduceMotion));
  }, [reduceMotion]);

  useEffect(() => {
    document.title =
      currentPage === 'treatments'
        ? 'Treatments & FAQ – Tini Touch Aesthetics'
        : 'Tini Touch Aesthetics – South Reno Aesthetic Nursing';
  }, [currentPage]);

  const navigateTo = useCallback((page: PageRoute, sectionId?: string) => {
    setCurrentPage(page);
    setRouteAnnouncement(
      page === 'treatments'
        ? 'Treatments and FAQ page loaded.'
        : 'Home page loaded.'
    );

    if (typeof window !== 'undefined') {
      const nextHash = sectionId ? `#${sectionId}` : `#${page}`;
      if (window.location.hash !== nextHash) {
        window.history.pushState(null, '', nextHash);
      }
    }

    if (sectionId) {
      setTimeout(() => {
        const target = document.getElementById(sectionId);
        if (target) {
          target.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth' });
        }
      }, 60);
    } else {
      window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' });
      setTimeout(() => {
        mainRef.current?.focus({ preventScroll: true });
      }, 60);
    }
  }, [reduceMotion]);

  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash.replace('#', '');
      if (hash === 'treatments' || hash === 'faq') {
        setCurrentPage('treatments');
      } else if (hash === 'home' || hash === 'about' || hash === '') {
        setCurrentPage('home');
      }
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  return (
    <div className="min-h-screen flex flex-col overflow-x-clip bg-[#FAF8F5] text-[#18293D]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-md focus:bg-[#18293D] focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-white"
      >
        Skip to main content
      </a>

      <div role="status" aria-live="polite" aria-atomic="true" className="sr-only">
        {routeAnnouncement}
      </div>

      <Header currentPage={currentPage} onNavigate={navigateTo} />

      <main id="main-content" ref={mainRef} tabIndex={-1} className="flex-1 focus:outline-none">
        {currentPage === 'home' ? (
          <HomePage onNavigate={navigateTo} />
        ) : (
          <TreatmentsPage onNavigate={navigateTo} />
        )}
      </main>

      <Footer
        onNavigate={navigateTo}
        onOpenAccessibility={() => setA11yOpen(true)}
      />

      <AccessibilityModal
        isOpen={a11yOpen}
        largeText={largeText}
        reduceMotion={reduceMotion}
        onToggleLargeText={() => setLargeText((prev) => !prev)}
        onToggleReduceMotion={() => setReduceMotion((prev) => !prev)}
        onClose={() => setA11yOpen(false)}
      />
    </div>
  );
}
