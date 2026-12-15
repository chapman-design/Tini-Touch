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

function getRouteFromLocation(): PageRoute {
  if (typeof window === 'undefined') return 'home';
  const pathname = window.location.pathname.replace(/\/+$/, '') || '/';
  const hash = window.location.hash.replace('#', '');
  if (pathname === '/treatments' || hash === 'treatments' || hash === 'faq') {
    return 'treatments';
  }
  return 'home';
}

export default function App() {
  const [currentPage, setCurrentPage] = useState<PageRoute>(getRouteFromLocation);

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
    const isTreatments = currentPage === 'treatments';
    const nextTitle = isTreatments
      ? 'Treatments & FAQ – Tini Touch Aesthetics'
      : 'Tini Touch Aesthetics – South Reno Aesthetic Nursing';
    const nextUrl = isTreatments
      ? 'https://tinitouchaesthetics.com/treatments'
      : 'https://tinitouchaesthetics.com/';
    const nextDescription = isTreatments
      ? 'Explore all 8 RN-led aesthetic treatments at Tini Touch Aesthetics in South Reno: Botox, Dysport, Daxxify, SkinPen microneedling, Integrity PRP/PRF, Sculptra, Hylenex, and patient FAQs.'
      : 'Subtle, natural-looking neurotoxins, SkinPen microneedling, PRP/PRF, and Sculptra in South Reno by Christina Wardle, BSN, RN. Book your consult.';

    document.title = nextTitle;

    const canonical = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (canonical) canonical.href = nextUrl;

    const ogUrl = document.querySelector<HTMLMetaElement>('meta[property="og:url"]');
    if (ogUrl) ogUrl.content = nextUrl;

    const ogTitle = document.querySelector<HTMLMetaElement>('meta[property="og:title"]');
    if (ogTitle) ogTitle.content = nextTitle;

    const ogDesc = document.querySelector<HTMLMetaElement>('meta[property="og:description"]');
    if (ogDesc) ogDesc.content = nextDescription;

    const twUrl = document.querySelector<HTMLMetaElement>('meta[name="twitter:url"]');
    if (twUrl) twUrl.content = nextUrl;

    const twTitle = document.querySelector<HTMLMetaElement>('meta[name="twitter:title"]');
    if (twTitle) twTitle.content = nextTitle;

    const twDesc = document.querySelector<HTMLMetaElement>('meta[name="twitter:description"]');
    if (twDesc) twDesc.content = nextDescription;

    const metaDesc = document.querySelector<HTMLMetaElement>('meta[name="description"]');
    if (metaDesc) metaDesc.content = nextDescription;
  }, [currentPage]);

  // Normalize legacy /#treatments URLs and scroll to section anchors on initial load
  useEffect(() => {
    if (typeof window === 'undefined') return;
    const hash = window.location.hash.replace('#', '');
    if (hash === 'treatments') {
      window.history.replaceState(null, '', '/treatments');
    } else if (hash === 'faq' && window.location.pathname !== '/treatments') {
      window.history.replaceState(null, '', '/treatments#faq');
    }

    if (hash && hash !== 'home' && hash !== 'treatments') {
      setTimeout(() => {
        const target = document.getElementById(hash);
        if (target) {
          target.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth' });
        }
      }, 80);
    }
  }, [reduceMotion]);

  const navigateTo = useCallback(
    (page: PageRoute, sectionId?: string) => {
      setCurrentPage(page);
      setRouteAnnouncement(
        page === 'treatments'
          ? 'Treatments and FAQ page loaded.'
          : 'Home page loaded.'
      );

      if (typeof window !== 'undefined') {
        const basePath = page === 'treatments' ? '/treatments' : '/';
        const nextUrl = sectionId ? `${basePath}#${sectionId}` : basePath;
        const currentUrl = `${window.location.pathname}${window.location.hash}`;
        if (currentUrl !== nextUrl) {
          window.history.pushState(null, '', nextUrl);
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
    },
    [reduceMotion]
  );

  useEffect(() => {
    const syncRoute = () => {
      setCurrentPage(getRouteFromLocation());
    };
    window.addEventListener('popstate', syncRoute);
    window.addEventListener('hashchange', syncRoute);
    return () => {
      window.removeEventListener('popstate', syncRoute);
      window.removeEventListener('hashchange', syncRoute);
    };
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
        currentPage={currentPage}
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
