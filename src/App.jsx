import { useState, useEffect, useCallback, useRef } from 'react';
import Navbar from './components/Navbar';
import SectionTransition from './components/SectionTransition';
import HeroAboutExperience from './components/HeroAboutExperience';
import MeetTheTeam from './components/MeetTheTeam';
import NotFound from './components/NotFound';
import LiveDemoSection from './components/sections/LiveDemoSection';
import HowItWorksSection from './components/sections/HowItWorksSection';
import WhatItDoesSection from './components/sections/WhatItDoesSection';
import LocalFirstSection from './components/sections/LocalFirstSection';
import InstallSection from './components/sections/InstallSection';
import FaqSection from './components/sections/FaqSection';
import MeetYourFirstBotSection from './components/sections/MeetYourFirstBotSection';
import ContentsPopover from './components/contents/ContentsPopover';
import { ArrowUpRight, ShieldCheck, Terminal, Cpu } from 'lucide-react';
import Lenis from 'lenis';
import 'lenis/dist/lenis.css';

function GitHubIcon({ className = 'w-4 h-4' }) {
  return (
    <svg className={className} fill="currentColor" viewBox="0 0 24 24">
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
      />
    </svg>
  );
}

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
      : 'home';

  const [activeSection, setActiveSection] = useState(initialSection);
  const [isContentsOpen, setIsContentsOpen] = useState(false);

  const [bootComplete, setBootComplete] = useState(
    () => isDirectOpen || initialSection === 'team'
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

      setActiveSection(targetSection);
      callback?.();
    },
    [activeSection]
  );

  // Sync section hash in browser URL
  useEffect(() => {
    if (activeSection === 'team') {
      window.history.replaceState(null, '', '#team');
    } else if (activeSection === 'home' && window.location.hash === '#team') {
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
      } else if (!window.location.hash || window.location.hash === '#') {
        setActiveSection('home');
      }
    };
    window.addEventListener('popstate', checkRoute);
    return () => window.removeEventListener('popstate', checkRoute);
  }, []);

  // Always start at the top on initial load / refresh
  useEffect(() => {
    if (isNotFound) return;
    if (typeof window !== 'undefined') {
      if ('scrollRestoration' in window.history) {
        window.history.scrollRestoration = 'manual';
      }
      if (window.location.hash && window.location.hash !== '#team') {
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

  const renderFooter = () => (
    <footer className="w-full border-t border-black/[0.08] bg-[#EDEDEA]/90 backdrop-blur-md mt-auto py-12 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
      {/* Top Hairline Accent */}
      <div className="absolute top-0 inset-x-0 h-[1px] bg-gradient-to-r from-transparent via-[#873FFF]/30 to-transparent pointer-events-none" />

      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-8">
        {/* Brand & Tagline */}
        <div className="flex flex-col sm:flex-row items-center gap-4 text-center sm:text-left">
          <div className="flex items-center gap-3">
            <img
              src="/logo.svg"
              alt="Amethyst Logo"
              className="w-7 h-7 object-contain drop-shadow-xs"
            />
            <span className="font-heading font-semibold text-base text-[#181F2F] tracking-tight">
              Amethyst
            </span>
          </div>
          <span className="hidden sm:inline text-neutral-300">|</span>
          <span className="text-neutral-600 font-body text-xs">
            Personal AI Operating System · Autonomous, Local-First, Zero-Telemetry
          </span>
        </div>

        {/* Quick Nav Anchors */}
        <div className="flex flex-wrap items-center justify-center gap-5 text-xs font-mono text-neutral-600">
          <a href="#demo" className="hover:text-[#873FFF] transition-colors">
            Demo
          </a>
          <a href="#how-it-works" className="hover:text-[#873FFF] transition-colors">
            Architecture
          </a>
          <a href="#features" className="hover:text-[#873FFF] transition-colors">
            Capabilities
          </a>
          <a href="#local-first" className="hover:text-[#873FFF] transition-colors">
            Security
          </a>
          <a href="#install" className="hover:text-[#873FFF] transition-colors">
            Install
          </a>
          <a href="#faq" className="hover:text-[#873FFF] transition-colors">
            FAQ
          </a>
        </div>

        {/* Meta & GitHub */}
        <div className="flex items-center gap-4 text-xs font-mono">
          <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-800 text-[11px]">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
            <span>v0.9.4 Core</span>
          </div>

          <a
            href="https://github.com/Wayn-Git/Amethyst"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#18202F] text-white hover:bg-black transition-colors"
          >
            <GitHubIcon className="w-3.5 h-3.5" />
            <span>GitHub</span>
            <ArrowUpRight className="w-3 h-3 opacity-60" />
          </a>

          <span className="text-neutral-500 text-[11px]">MIT</span>
        </div>
      </div>
    </footer>
  );

  const renderSection = (sectionId) => {
    if (sectionId === 'home') {
      return (
        <div className="w-full min-h-screen flex flex-col">
          <HeroAboutExperience
            onExploreClick={handleScrollToExplore}
            onBootComplete={handleBootComplete}
          />
          <LiveDemoSection />
          <HowItWorksSection />
          <WhatItDoesSection />
          <LocalFirstSection />
          <InstallSection />
          <FaqSection />
          <MeetYourFirstBotSection />
          {renderFooter()}
        </div>
      );
    }
    return <MeetTheTeam onBackHome={() => handleNavigate('home')} />;
  };

  return (
    <main className="w-full min-h-screen bg-[#F7F7F5] text-[#181F2F] selection:bg-[#873FFF] selection:text-white font-body flex flex-col">
      {/* FIXED MORPHING NAVBAR WITH LOGO-FIRST ENTER ANIMATION */}
      <Navbar
        bootComplete={bootComplete}
        currentSection={activeSection}
        onNavigate={handleNavigate}
        onOpenContents={() => setIsContentsOpen(true)}
      />

      {/* PHYSICAL DECK SLIDE TRANSITION */}
      <SectionTransition
        currentSection={activeSection}
        renderSection={renderSection}
      />

      {/* FLOATING TABLE OF CONTENTS POPOVER */}
      {activeSection === 'home' && (
        <ContentsPopover
          isOpen={isContentsOpen}
          onOpenChange={setIsContentsOpen}
        />
      )}
    </main>
  );
}
