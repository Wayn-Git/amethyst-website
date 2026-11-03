import { useState, useEffect, useRef } from 'react';
import { motion } from 'motion/react';
import { Play } from 'lucide-react';

export default function Navbar({
  bootComplete = false,
  isTransitioning = false,
  currentSection = 'home',
  onNavigate,
  onOpenContents,
}) {
  const isDirectOpen =
    typeof window !== 'undefined' &&
    (new URLSearchParams(window.location.search).get('state') === 'open' ||
      new URLSearchParams(window.location.search).get('state') === '3');
  const isPreOpened =
    typeof window !== 'undefined' &&
    new URLSearchParams(window.location.search).get('nav') === 'open';

  const [isOpen, setIsOpen] = useState(isPreOpened);
  const [enterPhase, setEnterPhase] = useState(() =>
    isDirectOpen ? 'expanded' : 'hidden'
  );

  const contentRef = useRef(null);
  const [contentHeight, setContentHeight] = useState(380);

  // Synchronize enter animation: Logo drops in first, then expands to full bar
  useEffect(() => {
    if (!bootComplete || isTransitioning) {
      setEnterPhase('hidden');
      return;
    }
    if (isDirectOpen) {
      setEnterPhase('expanded');
      return;
    }
    if (currentSection !== 'home') {
      setEnterPhase('expanded');
      return;
    }

    // Step 1: Logo capsule drops in
    setEnterPhase('logo');

    // Step 2: Expands horizontally into the full floating island bar
    const expandTimer = setTimeout(() => {
      setEnterPhase('expanded');
    }, 450);

    return () => clearTimeout(expandTimer);
  }, [bootComplete, isDirectOpen, currentSection, isTransitioning]);

  // Measure content height dynamically to support responsive layout and avoid layout projection bugs
  useEffect(() => {
    if (!contentRef.current) return;
    const updateHeight = () => {
      if (contentRef.current) {
        const h = contentRef.current.offsetHeight || contentRef.current.scrollHeight;
        if (h > 50) {
          setContentHeight(h);
        }
      }
    };
    updateHeight();
    const ro = new ResizeObserver(updateHeight);
    ro.observe(contentRef.current);
    window.addEventListener('resize', updateHeight);
    return () => {
      ro.disconnect();
      window.removeEventListener('resize', updateHeight);
    };
  }, []);

  // Close on Escape key
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') setIsOpen(false);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const navLinks = [
    { label: 'Home', section: 'home' },
    { label: 'Download', section: 'download' },
    { label: 'Contents', action: 'contents' },
    { label: 'Pricing', section: 'pricing' },
    { label: 'Meet The Team', section: 'team' },
    { label: 'Open Source', href: 'https://github.com/Wayn-Git/Amethyst' },
  ];

  const handleNavClick = (item, e) => {
    setIsOpen(false);

    if (item.href && item.href.startsWith('http')) return;

    e?.preventDefault();

    if (item.action === 'contents') {
      if (currentSection !== 'home') {
        onNavigate?.('home', () => {
          setTimeout(() => onOpenContents?.(), 300);
        });
      } else {
        onOpenContents?.();
      }
      return;
    }

    if (item.section) {
      if (item.section !== currentSection) {
        onNavigate?.(item.section);
      } else if (item.section === 'home' || item.section === 'pricing' || item.section === 'download') {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    }
  };

  return (
    <>
      {/* Dimmed Backdrop when menu is open */}
      <div
        className={`fixed inset-0 z-40 bg-black/45 backdrop-blur-[3px] transition-opacity duration-300 ${
          isOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
        onClick={() => setIsOpen(false)}
      />

      {/* Centered Morphing Navigation Bar / Card (Floating Fixed Island) */}
      <div
        id="navbar-container"
        className={`fixed top-6 sm:top-8 inset-x-0 z-50 flex justify-center pointer-events-none transition-all ease-out ${
          enterPhase === 'hidden' || !bootComplete || isTransitioning
            ? 'opacity-0 pointer-events-none -translate-y-8 scale-90 duration-150'
            : 'opacity-100 pointer-events-auto translate-y-0 scale-100 duration-300'
        }`}
      >
        <motion.nav
          initial={
            isDirectOpen
              ? { width: '330px', height: 60, opacity: 1, y: 0, scale: 1 }
              : { width: 60, height: 60, opacity: 0, y: -24, scale: 0.8 }
          }
          animate={{
            width:
              enterPhase === 'logo' || enterPhase === 'hidden' || !bootComplete || isTransitioning
                ? 60
                : isOpen
                ? 'min(720px, calc(100vw - 32px))'
                : 330,
            height: isOpen ? contentHeight + 60 : 60,
            opacity: enterPhase === 'hidden' || !bootComplete || isTransitioning ? 0 : 1,
            y: enterPhase === 'hidden' || !bootComplete || isTransitioning ? -24 : 0,
            scale: enterPhase === 'hidden' || !bootComplete || isTransitioning ? 0.8 : 1,
          }}
          transition={{
            type: 'spring',
            stiffness: 280,
            damping: 24,
            mass: 0.85,
          }}
          className="pointer-events-auto bg-[#F7F7F5] rounded-[24px] border border-black/[0.08] shadow-[0_20px_50px_-10px_rgba(0,0,0,0.18)] overflow-hidden"
        >
          {/* TOP BAR ROW: Logo, Product Name, Hamburger / Close Button */}
          <div
            className={`w-full h-[60px] flex items-center select-none transition-all duration-300 relative ${
              enterPhase === 'logo'
                ? 'justify-center px-0'
                : 'justify-between px-5 sm:px-6'
            }`}
          >
            {/* Left / Center: Official Amethyst Logo with smooth rotation & scroll to top */}
            <a
              href="#"
              onClick={(e) => {
                e.preventDefault();
                setIsOpen(false);
                if (currentSection !== 'home') {
                  onNavigate?.('home');
                } else {
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }
              }}
              className={`flex h-[60px] w-[60px] items-center justify-center cursor-pointer group transition-all duration-300 ${
                enterPhase === 'logo' ? 'mx-auto' : '-ml-2'
              }`}
              title="Amethyst Home"
            >
              <motion.div
                initial={isPreOpened ? { rotate: -180 } : { rotate: 0 }}
                animate={{
                  rotate: isOpen ? -180 : 0,
                  scale: enterPhase === 'logo' ? [0.6, 1.15, 1] : 1,
                }}
                transition={{ type: 'spring', stiffness: 260, damping: 20 }}
                whileHover={{ rotate: 180, scale: 0.95 }}
                className="flex items-center justify-center"
              >
                <img
                  src="/logo.svg"
                  alt="Amethyst Logo"
                  className="w-[26px] h-[26px] object-contain select-none"
                />
              </motion.div>
            </a>

            {/* Center: Brand Name (Montserrat bold uppercase tracking) */}
            <motion.span
              animate={{
                opacity: enterPhase === 'expanded' ? 1 : 0,
                scale: enterPhase === 'expanded' ? 1 : 0.8,
                x: enterPhase === 'expanded' ? 0 : -10,
              }}
              transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
              className={`font-heading font-extrabold text-[15px] sm:text-base tracking-[0.18em] uppercase text-[#181F2F] whitespace-nowrap ${
                enterPhase === 'logo' ? 'hidden' : 'inline-block'
              }`}
            >
              AMETHYST
            </motion.span>

            {/* Right: Morphing Hamburger into exact ✕ Close Button */}
            <motion.div
              animate={{
                opacity: enterPhase === 'expanded' ? 1 : 0,
                scale: enterPhase === 'expanded' ? 1 : 0.8,
                x: enterPhase === 'expanded' ? 0 : 10,
              }}
              transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
              className={`items-center ${enterPhase === 'logo' ? 'hidden' : 'flex'}`}
            >
              <button
                type="button"
                onClick={() => setIsOpen((prev) => !prev)}
                aria-label={isOpen ? 'Close menu' : 'Open menu'}
                aria-expanded={isOpen}
                className="group relative h-[60px] w-[60px] -mr-2 cursor-pointer flex items-center justify-center select-none"
              >
                <div className="absolute inset-0 m-2.5 flex items-center justify-center rounded-xl transition-colors duration-200 group-hover:bg-black/5" />
                <motion.span
                  initial={isPreOpened ? { rotate: 45, y: 0 } : { rotate: 0, y: -4.5 }}
                  animate={
                    isOpen
                      ? { rotate: 45, y: 0 }
                      : { rotate: 0, y: -4.5 }
                  }
                  transition={{ type: 'spring', stiffness: 300, damping: 25 }}
                  className="absolute h-[1.8px] w-[19px] rounded-full bg-[#181F2F]"
                />
                <motion.span
                  initial={isPreOpened ? { rotate: -45, y: 0 } : { rotate: 0, y: 4.5 }}
                  animate={
                    isOpen
                      ? { rotate: -45, y: 0 }
                      : { rotate: 0, y: 4.5 }
                  }
                  transition={{ type: 'spring', stiffness: 300, damping: 25 }}
                  className="absolute h-[1.8px] w-[19px] rounded-full bg-[#181F2F]"
                />
              </button>
            </motion.div>
          </div>

          {/* EXPANDED CONTENT: Navigation List, Featured Story Card, Footer Strip */}
          <motion.div
            ref={contentRef}
            initial={isPreOpened ? { opacity: 1 } : { opacity: 0 }}
            animate={{
              opacity: isOpen ? 1 : 0,
            }}
            transition={{
              duration: isOpen ? 0.22 : 0.14,
              ease: 'easeOut',
            }}
            style={{
              pointerEvents: isOpen ? 'auto' : 'none',
            }}
            className="w-[min(720px,calc(100vw-32px))] px-6 sm:px-8 pt-2 pb-7"
          >
            {/* Two-Column Layout */}
            <div className="grid grid-cols-1 md:grid-cols-12 gap-7 items-center">
              {/* Left Column: Navigation Links */}
              <div className="md:col-span-5 flex flex-col space-y-4 py-1">
                {navLinks.map((item) => {
                  const isActive = item.section ? currentSection === item.section : false;
                  return (
                    <a
                      key={item.label}
                      href={item.href || '#'}
                      onClick={(e) => handleNavClick(item, e)}
                      className={`font-heading font-medium text-lg sm:text-[19px] tracking-tight hover:text-[#873FFF] hover:translate-x-1 transition-all duration-150 inline-flex items-center gap-2.5 cursor-pointer ${
                        isActive
                          ? 'text-[#873FFF] font-semibold'
                          : 'text-[#181F2F]'
                      }`}
                    >
                      {item.label}
                      {isActive && (
                        <span className="w-2 h-2 rounded-[2px] bg-[#873FFF] shrink-0" />
                      )}
                    </a>
                  );
                })}
              </div>

              {/* Right Column: Architectural Grey Desktop App Skeleton */}
              <div className="md:col-span-7">
                <div className="relative w-full aspect-[16/10] rounded-2xl overflow-hidden shadow-xs bg-white border border-black/[0.08] flex flex-col justify-between p-4 select-none">
                  {/* Subtle Shimmer */}
                  <div className="absolute inset-0 pointer-events-none shimmer-effect opacity-35 z-10" />

                  {/* Window Title Bar Skeleton */}
                  <div className="flex items-center justify-between pb-3 border-b border-black/[0.06]">
                    <div className="flex items-center gap-1.5">
                      <span className="w-2.5 h-2.5 rounded-[3px] bg-neutral-300" />
                      <span className="w-2.5 h-2.5 rounded-[3px] bg-neutral-300" />
                      <span className="w-2.5 h-2.5 rounded-[3px] bg-neutral-300" />
                    </div>
                    <div className="h-4 w-28 sm:w-36 rounded-md bg-neutral-200 border border-black/[0.03]" />
                    <div className="h-4 w-10 rounded bg-neutral-200" />
                  </div>

                  {/* Body Wireframe Grid */}
                  <div className="grid grid-cols-12 gap-3 py-2 flex-1 items-center">
                    {/* Left Rail */}
                    <div className="col-span-4 space-y-2">
                      <div className="h-2.5 w-full rounded bg-neutral-300/80" />
                      <div className="h-2 w-4/5 rounded bg-neutral-200" />
                      <div className="h-2 w-3/4 rounded bg-neutral-200" />
                    </div>

                    {/* Right Main Viewport */}
                    <div className="col-span-8 p-3 rounded-xl bg-neutral-50 border border-black/[0.04] space-y-2">
                      <div className="flex items-center justify-between">
                        <div className="h-3 w-24 rounded bg-neutral-300" />
                        <div className="h-5 w-12 rounded bg-neutral-200" />
                      </div>
                      <div className="h-2 w-full rounded bg-neutral-200" />
                      <div className="h-2 w-5/6 rounded bg-neutral-200" />
                    </div>
                  </div>

                  {/* Footer Status Wireframe */}
                  <div className="flex items-center justify-between pt-2 border-t border-black/[0.04]">
                    <div className="h-2 w-20 rounded bg-neutral-200" />
                    <div className="h-2 w-12 rounded bg-neutral-300" />
                  </div>
                </div>
              </div>
            </div>

            {/* Bottom Metadata Strip matching reference */}
            <div className="mt-7 pt-4 border-t border-black/[0.06] flex flex-wrap items-center justify-between gap-3 font-heading text-[11px] font-medium tracking-[0.12em] text-[#181F2F]/65">
              <span>
                THE PERSONAL AI OPERATING SYSTEM
              </span>
              <span className="hidden sm:inline-block">
                LAUNCHING 2026
              </span>
              <a
                href="#beta"
                onClick={() => setIsOpen(false)}
                className="flex items-center gap-2 hover:text-[#873FFF] transition-colors cursor-pointer group"
              >
                <span className="uppercase text-[#181F2F] group-hover:text-[#873FFF] transition-colors">BETA APPLICATION</span>
                <span className="w-2 h-2 rounded-[3px] bg-[#873FFF] shadow-[0_0_8px_rgba(135,63,255,0.45)] inline-block shrink-0 group-hover:scale-110 transition-transform" />
              </a>
            </div>
          </motion.div>
        </motion.nav>
      </div>
    </>
  );
}
