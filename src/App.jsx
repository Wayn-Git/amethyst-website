import { useState, useEffect, useCallback, useRef } from 'react';
import { AnimatePresence } from 'motion/react';
import Navbar from './components/Navbar';
import SectionTransition from './components/SectionTransition';
import HeroAboutExperience from './components/HeroAboutExperience';
import MeetTheTeam from './components/MeetTheTeam';
import NotFound from './components/NotFound';
import ProductStorySection from './components/sections/ProductStorySection';
import LiveDemoSection from './components/sections/LiveDemoSection';
import ConnectsToAppsSection from './components/sections/ConnectsToAppsSection';
import CustomerStoriesSection from './components/sections/CustomerStoriesSection';
import FaqSection from './components/sections/FaqSection';
import InstallSection from './components/sections/InstallSection';
import HomeDownloadBanner from './components/sections/HomeDownloadBanner';
import ContentsPopover from './components/contents/ContentsPopover';
import Footer from './components/Footer';
import Lenis from 'lenis';
import 'lenis/dist/lenis.css';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

import PricingSection from './components/PricingSection';
import DownloadsSection from './components/DownloadsSection';

export default function App() {
  const lenisRef = useRef(null);

  const isDirectOpen =
    typeof window !== 'undefined' &&
    (new URLSearchParams(window.location.search).get('state') === 'open' ||
      new URLSearchParams(window.location.search).get('state') === '3');

  const initialSection =
    typeof window !== 'undefined' &&
    (window.location.hash === '#team' ||
      new URLSearchParams(window.location.search).get('section') === 'team')
      ? 'team'
      : typeof window !== 'undefined' &&
        (window.location.hash === '#pricing' ||
          new URLSearchParams(window.location.search).get('section') === 'pricing')
      ? 'pricing'
      : typeof window !== 'undefined' &&
        (window.location.hash === '#download' ||
          window.location.hash === '#downloads' ||
          new URLSearchParams(window.location.search).get('section') === 'download' ||
          new URLSearchParams(window.location.search).get('section') === 'downloads')
      ? 'download'
      : typeof window !== 'undefined' &&
        new URLSearchParams(window.location.search).get('section') === 'banner'
      ? 'banner'
      : 'home';

  const [activeSection, setActiveSection] = useState(initialSection);
  const [isContentsOpen, setIsContentsOpen] = useState(false);
  const [isTransitioning, setIsTransitioning] = useState(false);

  const [bootComplete, setBootComplete] = useState(
    () => isDirectOpen || initialSection === 'team' || initialSection === 'pricing' || initialSection === 'download' || initialSection === 'banner'
  );
  const [isNotFound, setIsNotFound] = useState(() => {
    if (typeof window === 'undefined') return false;
    const path = window.location.pathname;
    const search = new URLSearchParams(window.location.search);
    return (
      (path !== '/' && path !== '') ||
      search.get('page') === '404' ||
      search.get('state') === '404'
    );
  });

  // Initialize Lenis smooth scroll engine
  useEffect(() => {
    if (typeof window === 'undefined') return;

    const lenis = new Lenis({
      duration: 1.25,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      touchMultiplier: 1.4,
    });
    lenisRef.current = lenis;
    window.__lenis = lenis;

    lenis.on('scroll', ScrollTrigger.update);

    let frameId;
    function raf(time) {
      lenis.raf(time);
      frameId = requestAnimationFrame(raf);
    }
    frameId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(frameId);
      lenis.destroy();
      lenisRef.current = null;
      window.__lenis = null;
    };
  }, []);

  const handleBootComplete = useCallback(() => {
    setBootComplete(true);
  }, []);

  const handleScrollToExplore = () => {
    if (typeof window !== 'undefined' && window.innerWidth < 1024) {
      document.getElementById('mobile-about')?.scrollIntoView({ behavior: 'smooth' });
      return;
    }
    const el = document.getElementById('about');
    if (el) {
      const target = el.offsetTop + (el.offsetHeight - window.innerHeight) * 0.15;
      if (lenisRef.current) {
        lenisRef.current.scrollTo(target, { duration: 1.4 });
      } else {
        window.scrollTo({ top: target, behavior: 'smooth' });
      }
    }
  };

  // Section Switch Navigation Trigger
  const handleNavigate = useCallback(
    (targetSection, callback) => {
      if (targetSection === activeSection) {
        callback?.();
        return;
      }

      setIsTransitioning(true);
      setActiveSection(targetSection);
      callback?.();
    },
    [activeSection]
  );

  // Sync section hash in browser URL
  useEffect(() => {
    if (activeSection === 'team') {
      window.history.replaceState(null, '', '#team');
    } else if (activeSection === 'pricing') {
      window.history.replaceState(null, '', '#pricing');
    } else if (activeSection === 'download') {
      window.history.replaceState(null, '', '#download');
    } else if (activeSection === 'home' && (window.location.hash === '#team' || window.location.hash === '#pricing' || window.location.hash === '#download' || window.location.hash === '#downloads')) {
      window.history.replaceState(null, '', window.location.pathname);
    }
  }, [activeSection]);

  // Route & popstate listener for custom 404 page & section back/forward
  useEffect(() => {
    const checkRoute = () => {
      const path = window.location.pathname;
      const search = new URLSearchParams(window.location.search);
      setIsNotFound(
        (path !== '/' && path !== '') ||
          search.get('page') === '404' ||
          search.get('state') === '404'
      );

      if (window.location.hash === '#team') {
        setActiveSection('team');
      } else if (window.location.hash === '#pricing') {
        setActiveSection('pricing');
      } else if (window.location.hash === '#download' || window.location.hash === '#downloads') {
        setActiveSection('download');
      } else if (!window.location.hash || window.location.hash === '#') {
        setActiveSection('home');
      }
    };
    window.addEventListener('popstate', checkRoute);
    window.addEventListener('hashchange', checkRoute);
    return () => {
      window.removeEventListener('popstate', checkRoute);
      window.removeEventListener('hashchange', checkRoute);
    };
  }, []);

  // Always start at the top on initial load / refresh
  useEffect(() => {
    if (isNotFound) return;
    if (typeof window !== 'undefined') {
      if ('scrollRestoration' in window.history) {
        window.history.scrollRestoration = 'manual';
      }
      if (window.location.hash && window.location.hash !== '#team' && window.location.hash !== '#pricing' && window.location.hash !== '#download' && window.location.hash !== '#downloads') {
        window.history.replaceState(null, '', window.location.pathname);
      }
      const scrollParam = new URLSearchParams(window.location.search).get('scroll');
      const targetScroll = scrollParam ? parseInt(scrollParam, 10) : 0;
      if (lenisRef.current) {
        lenisRef.current.scrollTo(targetScroll, { immediate: true });
      }
      window.scrollTo({ top: targetScroll, left: 0, behavior: 'instant' });
      const frameId = requestAnimationFrame(() => {
        if (lenisRef.current) {
          lenisRef.current.scrollTo(targetScroll, { immediate: true });
        }
        window.scrollTo(0, targetScroll);
      });
      return () => cancelAnimationFrame(frameId);
    }
  }, [isNotFound]);

  // If visiting /404 or any unknown path, render custom 404 error page
  if (isNotFound) {
    return <NotFound onNavigateHome={() => setIsNotFound(false)} />;
  }

  const renderSection = (sectionId) => {
    if (sectionId === 'home') {
      return (
        <div className="w-full min-h-screen flex flex-col">
          <HeroAboutExperience
            onExploreClick={handleScrollToExplore}
            onBootComplete={handleBootComplete}
            hasBooted={bootComplete}
          />
      
          <ProductStorySection />
          <LiveDemoSection />
          <ConnectsToAppsSection />
          <CustomerStoriesSection />
          <FaqSection />
          <InstallSection />
          <Footer
            onNavigateHome={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            onNavigateDownload={() => handleNavigate('download')}
          />
        </div>
      );
    }
    if (sectionId === 'download') {
      return <DownloadsSection onBackHome={() => handleNavigate('home')} />;
    }
    if (sectionId === 'banner') {
      return (
        <div className="w-full min-h-screen bg-[#0A0D18] flex flex-col justify-end">
          <HomeDownloadBanner onExploreDownloads={() => handleNavigate('download')} />
          <Footer onNavigateHome={() => handleNavigate('home')} onNavigateDownload={() => handleNavigate('download')} />
        </div>
      );
    }
    if (sectionId === 'pricing') {
      return <PricingSection onBackHome={() => handleNavigate('home')} />;
    }
    return <MeetTheTeam onBackHome={() => handleNavigate('home')} />;
  };

  return (
    <main className="w-full min-h-screen bg-[#F7F7F5] text-[#181F2F] selection:bg-[#873FFF] selection:text-white font-body flex flex-col">
      {/* FIXED MORPHING NAVBAR WITH LOGO-FIRST ENTER ANIMATION */}
      <Navbar
        bootComplete={bootComplete}
        isTransitioning={isTransitioning}
        currentSection={activeSection}
        onNavigate={handleNavigate}
        onOpenContents={() => setIsContentsOpen(true)}
      />

      {/* PHYSICAL DECK SLIDE TRANSITION */}
      <SectionTransition
        currentSection={activeSection}
        renderSection={renderSection}
        onTransitionChange={setIsTransitioning}
        onSettled={() => setIsTransitioning(false)}
      />

      {/* FLOATING TABLE OF CONTENTS POPOVER (Hidden during hero animation and transitions) */}
      <AnimatePresence>
        {activeSection === 'home' && bootComplete && !isTransitioning && (
          <ContentsPopover
            isOpen={isContentsOpen}
            onOpenChange={setIsContentsOpen}
          />
        )}
      </AnimatePresence>
    </main>
  );
}
