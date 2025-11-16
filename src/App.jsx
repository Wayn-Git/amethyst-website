import { useState, useEffect, useCallback } from 'react';
import Navbar from './components/Navbar';
import HeroAboutExperience from './components/HeroAboutExperience';
import AgentWorkspaceSection from './components/AgentWorkspaceSection';
import BuildInProduction from './components/BuildInProduction';
import MeetTheTeam from './components/MeetTheTeam';
import SectionTransition from './components/SectionTransition';
import NotFound from './components/NotFound';
import LiveDemoSection from './components/sections/LiveDemoSection';
import HowItWorksSection from './components/sections/HowItWorksSection';
import WhatItDoesSection from './components/sections/WhatItDoesSection';
import LocalFirstSection from './components/sections/LocalFirstSection';
import InstallSection from './components/sections/InstallSection';
import FaqSection from './components/sections/FaqSection';
import MeetYourFirstBotSection from './components/sections/MeetYourFirstBotSection';
import ContentsPopover from './components/contents/ContentsPopover';
import { ArrowUpRight } from 'lucide-react';

function GitHubIcon({ className = 'w-4 h-4' }) {
  return (
    <svg className={className} fill="currentColor" viewBox="0 0 24 24">
      <path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
    </svg>
  );
}

export default function App() {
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
  const [hasBootedHero, setHasBootedHero] = useState(false);
  const [isContentsOpen, setIsContentsOpen] = useState(false);

  const [bootComplete, setBootComplete] = useState(
    () => isDirectOpen || initialSection === 'team'
  );
  const [isNotFound, setIsNotFound] = useState(() => {
    if (typeof window === 'undefined') return false;
    const path = window.location.pathname;
    const search = new URLSearchParams(window.location.search);
    return (path !== '/' && path !== '') || search.get('page') === '404' || search.get('state') === '404';
  });

  const handleBootComplete = useCallback(() => {
    setBootComplete(true);
    setHasBootedHero(true);
  }, []);

  const handleScrollToExplore = () => {
    if (typeof window !== 'undefined' && window.innerWidth < 1024) {
      document.getElementById('mobile-about')?.scrollIntoView({ behavior: 'smooth' });
      return;
    }
    const el = document.getElementById('hero-experience');
    if (el) {
      const target = el.offsetTop + (el.offsetHeight - window.innerHeight) * 0.22;
      window.scrollTo({ top: target, behavior: 'smooth' });
    }
  };

  // Section Switch Navigation Trigger
  const handleNavigate = useCallback(
    (targetSection, callback) => {
      if (targetSection === activeSection) {
        callback?.();
        return;
      }

      setHasBootedHero(true);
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
      setIsNotFound((path !== '/' && path !== '') || search.get('page') === '404' || search.get('state') === '404');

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
      window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
      const frameId = requestAnimationFrame(() => {
        window.scrollTo(0, 0);
      });
      return () => cancelAnimationFrame(frameId);
    }
  }, [isNotFound]);

  // If visiting /404 or any unknown path, render custom 404 error page
  if (isNotFound) {
    return <NotFound onNavigateHome={() => setIsNotFound(false)} />;
  }

  const renderFooter = () => (
    <footer className="w-full border-t border-black/[0.08] bg-[#EDEDEA]/80 mt-auto py-10 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-6">
        <div className="flex items-center gap-3">
          <img src="/logo.svg" alt="Amethyst Logo" className="w-6 h-6 object-contain" />
          <span className="font-heading font-semibold text-sm text-[#181F2F] tracking-tight">Amethyst</span>
          <span className="text-neutral-500 text-xs">· Personal AI Operating System</span>
        </div>

        <div className="flex items-center gap-6 text-xs font-mono text-neutral-600">
          <a
            href="https://github.com/Wayn-Git/Amethyst"
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-1.5 hover:text-[#181F2F] transition-colors"
          >
            <GitHubIcon className="w-4 h-4" />
            <span>Wayn-Git/Amethyst</span>
            <ArrowUpRight className="w-3 h-3 opacity-60" />
          </a>
          <span>MIT License</span>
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
            hasBooted={hasBootedHero}
          />
          <LiveDemoSection />
          <HowItWorksSection />
          <WhatItDoesSection />
          <LocalFirstSection />
          <AgentWorkspaceSection />
          <InstallSection />
          <BuildInProduction />
          <FaqSection />
          <MeetYourFirstBotSection />
          {renderFooter()}
        </div>
      );
    }
    return <MeetTheTeam onBackHome={() => handleNavigate('home')} />;
  };

  return (
    <main className="w-full min-h-screen bg-[#F7F7F5] text-[#181F2F] selection:bg-[#873FFF] selection:text-white overflow-x-clip font-body flex flex-col">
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
