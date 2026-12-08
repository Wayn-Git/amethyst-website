import { useState, useEffect, useRef } from 'react';
import { motion } from 'motion/react';

export default function Navbar({
  bootComplete = false,
  isTransitioning = false,
  currentSection = 'home',
  onNavigate,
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
  const [contentHeight, setContentHeight] = useState(340);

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

    setEnterPhase('logo');

    const expandTimer = setTimeout(() => {
      setEnterPhase('expanded');
    }, 450);

    return () => clearTimeout(expandTimer);
  }, [bootComplete, isDirectOpen, currentSection, isTransitioning]);

  // Measure expanded content height dynamically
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

  // Separate top-level sections only
  const navLinks = [
    { label: 'Home', section: 'home' },
    { label: 'Download', section: 'download' },
    { label: 'Pricing', section: 'pricing' },
    { label: 'Meet The Team', section: 'team' },
  ];

  const handleNavClick = (item, e) => {
    setIsOpen(false);
    e?.preventDefault();

    if (item.section) {
      if (item.section !== currentSection) {
        onNavigate?.(item.section);
      } else {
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

      {/* Centered Morphing Navigation Bar / Card */}
      <div
        id="navbar-container"
        className={`fixed top-6 sm:top-8 inset-x-0 z-50 flex justify-center pointer-events-none transition-[opacity,transform] ease-out ${
          enterPhase === 'hidden' || !bootComplete || isTransitioning
            ? 'opacity-0 pointer-events-none -translate-y-8 scale-90 duration-150'
            : 'opacity-100 pointer-events-auto translate-y-0 scale-100 duration-300'
        }`}
      >
        <motion.nav
          aria-label="Primary navigation"
          initial={
            isDirectOpen
              ? { width: 330, height: 60, opacity: 1, y: 0, scale: 1 }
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
            duration: 0.55,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="pointer-events-auto bg-canvas rounded-card border border-black/[0.08] shadow-[0_20px_50px_-10px_rgba(0,0,0,0.18)] overflow-hidden"
        >
          {/* TOP BAR ROW: Perfect Left / Center / Right Grid Alignment */}
          <div
            className={`w-full h-[60px] select-none relative ${
              enterPhase === 'logo'
                ? 'flex items-center justify-center px-0'
                : 'grid grid-cols-[44px_1fr_44px] items-center px-3 sm:px-4'
            }`}
          >
            {/* Left: Official Amethyst Logo */}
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
              className="flex h-[44px] w-[44px] items-center justify-center cursor-pointer group justify-self-start rounded-control"
              title="Amethyst Home"
            >
              <motion.div
                initial={isPreOpened ? { rotate: -180 } : { rotate: 0 }}
                animate={{
                  rotate: isOpen ? -180 : 0,
                  scale: enterPhase === 'logo' ? [0.6, 1.1, 1] : 1,
                }}
                transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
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

            {/* Center: Brand Wordmark */}
            <motion.span
              animate={{
                opacity: enterPhase === 'expanded' ? 1 : 0,
                scale: enterPhase === 'expanded' ? 1 : 0.85,
              }}
              transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
              className={`justify-self-center font-heading font-extrabold text-base tracking-[0.18em] uppercase text-ink whitespace-nowrap ${
                enterPhase === 'logo' ? 'hidden' : 'inline-block'
              }`}
            >
              AMETHYST
            </motion.span>

            {/* Right: Morphing Hamburger into Close Button */}
            <motion.div
              animate={{
                opacity: enterPhase === 'expanded' ? 1 : 0,
                scale: enterPhase === 'expanded' ? 1 : 0.85,
              }}
              transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
              className={`justify-self-end items-center ${enterPhase === 'logo' ? 'hidden' : 'flex'}`}
            >
              <button
                type="button"
                onClick={() => setIsOpen((prev) => !prev)}
                aria-label={isOpen ? 'Close menu' : 'Open menu'}
                aria-expanded={isOpen}
                className="group relative h-[44px] w-[44px] cursor-pointer flex items-center justify-center select-none rounded-control hover:bg-black/5 transition-colors duration-200"
              >
                <motion.span
                  initial={isPreOpened ? { rotate: 45, y: 0 } : { rotate: 0, y: -4.5 }}
                  animate={isOpen ? { rotate: 45, y: 0 } : { rotate: 0, y: -4.5 }}
                  transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                  className="absolute h-[1.8px] w-[19px] rounded-indicator bg-surface"
                />
                <motion.span
                  initial={isPreOpened ? { rotate: -45, y: 0 } : { rotate: 0, y: 4.5 }}
                  animate={isOpen ? { rotate: -45, y: 0 } : { rotate: 0, y: 4.5 }}
                  transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                  className="absolute h-[1.8px] w-[19px] rounded-indicator bg-surface"
                />
              </button>
            </motion.div>
          </div>

          {/* EXPANDED CONTENT */}
          <motion.div
            ref={contentRef}
            initial={isPreOpened ? { opacity: 1 } : { opacity: 0 }}
            animate={{
              opacity: isOpen ? 1 : 0,
            }}
            transition={{
              duration: isOpen ? 0.25 : 0.14,
              ease: 'easeOut',
            }}
            style={{
              pointerEvents: isOpen ? 'auto' : 'none',
            }}
            className="w-[min(720px,calc(100vw-32px))] px-6 sm:px-8 pt-2 pb-7"
          >
            <div className="grid grid-cols-1 md:grid-cols-12 gap-7 items-center">
              {/* Left Column: Separate Section Links Only */}
              <div className="md:col-span-5 flex flex-col space-y-4 py-1">
                {navLinks.map((item) => {
                  const isActive = currentSection === item.section;
                  return (
                    <a
                      key={item.label}
                      href={`#${item.section}`}
                      onClick={(e) => handleNavClick(item, e)}
                      className={`font-heading font-medium text-lg tracking-tight hover:text-brand hover:translate-x-1 transition-[color,transform] duration-150 inline-flex items-center gap-2.5 cursor-pointer rounded-tag ${
                        isActive ? 'text-brand font-semibold' : 'text-ink'
                      }`}
                    >
                      {item.label}
                    </a>
                  );
                })}
              </div>

              {/* Right Column: Architectural Grey Desktop App Skeleton */}
              <div className="md:col-span-7" aria-hidden="true">
                <div className="relative w-full aspect-[16/10] rounded-card overflow-hidden shadow-xs bg-white border border-black/[0.08] flex flex-col justify-between p-4 select-none">
                  <div className="absolute inset-0 pointer-events-none shimmer-effect opacity-35 z-10" />

                  <div className="flex items-center justify-between pb-3 border-b border-black/[0.06]">
                    <div className="flex items-center gap-1.5">
                      <span className="w-2.5 h-2.5 rounded-indicator bg-neutral-300" />
                      <span className="w-2.5 h-2.5 rounded-indicator bg-neutral-300" />
                      <span className="w-2.5 h-2.5 rounded-indicator bg-neutral-300" />
                    </div>
                    <div className="h-4 w-28 sm:w-36 rounded-tag bg-neutral-200 border border-black/[0.03]" />
                    <div className="h-4 w-10 rounded bg-neutral-200" />
                  </div>

                  <div className="grid grid-cols-12 gap-3 py-2 flex-1 items-center">
                    <div className="col-span-4 space-y-2">
                      <div className="h-2.5 w-full rounded bg-neutral-300/80" />
                      <div className="h-2 w-4/5 rounded bg-neutral-200" />
                      <div className="h-2 w-3/4 rounded bg-neutral-200" />
                    </div>

                    <div className="col-span-8 p-3 rounded-control bg-neutral-50 border border-black/[0.04] space-y-2">
                      <div className="flex items-center justify-between">
                        <div className="h-3 w-24 rounded bg-neutral-300" />
                        <div className="h-5 w-12 rounded bg-neutral-200" />
                      </div>
                      <div className="h-2 w-full rounded bg-neutral-200" />
                      <div className="h-2 w-5/6 rounded bg-neutral-200" />
                    </div>
                  </div>

                  <div className="flex items-center justify-between pt-2 border-t border-black/[0.04]">
                    <div className="h-2 w-20 rounded bg-neutral-200" />
                    <div className="h-2 w-12 rounded bg-neutral-300" />
                  </div>
                </div>
              </div>
            </div>

            {/* Bottom Metadata Strip: Perfect Left / Center / Right 3-Column Alignment */}
            <div className="mt-7 pt-4 border-t border-black/[0.06] grid grid-cols-1 sm:grid-cols-3 items-center gap-2 sm:gap-3 font-heading text-micro font-medium tracking-[0.12em] text-ink/65">
              <span className="text-left">
                THE PERSONAL AI OPERATING SYSTEM
              </span>
              <span className="hidden sm:block text-center">
                LAUNCHING 2026
              </span>
              <a
                href="#beta"
                onClick={() => setIsOpen(false)}
                className="sm:justify-self-end sm:text-right uppercase text-ink hover:text-brand transition-colors cursor-pointer whitespace-nowrap"
              >
                BETA APPLICATION
              </a>
            </div>
          </motion.div>
        </motion.nav>
      </div>
    </>
  );
}
