import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X } from 'lucide-react';
import { CONTENTS_ENTRIES } from './contentsData';

export default function ContentsPopover({
  isOpen: controlledIsOpen,
  onOpenChange,
}) {
  const [internalIsOpen, setInternalIsOpen] = useState(false);
  const isControlled = controlledIsOpen !== undefined;
  const isOpen = isControlled ? controlledIsOpen : internalIsOpen;

  const setIsOpen = (next) => {
    if (!isControlled) {
      setInternalIsOpen(next);
    }
    onOpenChange?.(next);
  };

  const [activeSection, setActiveSection] = useState('about');
  const [hasScrolled, setHasScrolled] = useState(false);
  const [, setHoveredIdx] = useState(null);
  const closeTimerRef = useRef(null);

  // Clear hover timer on unmount
  useEffect(() => {
    return () => {
      if (closeTimerRef.current) clearTimeout(closeTimerRef.current);
    };
  }, []);

  const handlePointerEnter = () => {
    if (closeTimerRef.current) {
      clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
    // Instant smooth opening on hover
    if (typeof window !== 'undefined' && window.matchMedia('(hover: hover)').matches) {
      setIsOpen(true);
    }
  };

  const handlePointerLeave = () => {
    if (typeof window !== 'undefined' && window.matchMedia('(hover: hover)').matches) {
      closeTimerRef.current = setTimeout(() => {
        setIsOpen(false);
      }, 200);
    }
  };

  // ScrollSpy to track currently visible section among the entries
  useEffect(() => {
    const handleScroll = () => {
      if (typeof window !== 'undefined') {
        setHasScrolled(window.scrollY > 80);
      }
      const scrollPos = window.scrollY + window.innerHeight * 0.38;
      for (let i = CONTENTS_ENTRIES.length - 1; i >= 0; i--) {
        const entry = CONTENTS_ENTRIES[i];
        const el = document.getElementById(entry.anchor);
        if (el) {
          const top = el.offsetTop;
          if (scrollPos >= top) {
            setActiveSection(entry.id);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close on Escape key
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape' && isOpen) {
        setIsOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen]);

  const handleNavigateTo = (anchor, id) => {
    setIsOpen(false);
    setActiveSection(id);
    const el = document.getElementById(anchor);
    if (el) {
      const offset = 80;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = el.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth',
      });
    }
  };

  const activeIndex = Math.max(
    0,
    CONTENTS_ENTRIES.findIndex((e) => e.id === activeSection)
  );

  return (
    <>
      {/* Backdrop overlay (tap to close on mobile, click outside on desktop) */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.15, ease: 'easeOut' }}
            onClick={() => setIsOpen(false)}
            className="fixed inset-0 z-40 bg-black/20 backdrop-blur-[2px]"
          />
        )}
      </AnimatePresence>

      <motion.div
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        exit={{ opacity: 0, x: 20 }}
        transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
        onPointerEnter={handlePointerEnter}
        onPointerLeave={handlePointerLeave}
        className="contents-hover-boundary"
      >
        <AnimatePresence mode="wait">
          {!isOpen ? (
            /* ==============================================================
               CLOSED STATE:
               - DESKTOP: Right-anchored vertical indicator capsule with 6 dashes
               - MOBILE: Floating glassmorphic bottom pill with section counter
               ============================================================== */
            <motion.div
              key="closed-trigger"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
              className="select-none"
            >
              {/* MOBILE TRIGGER: Floating Glassmorphic Pill (Appears when scrolled into content) */}
              <AnimatePresence>
                {hasScrolled && (
                  <motion.div
                    initial={{ opacity: 0, y: 16, scale: 0.92 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 16, scale: 0.92 }}
                    transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
                    className="sm:hidden fixed bottom-5 right-4 z-40"
                  >
                    <button
                      type="button"
                      onClick={() => setIsOpen(true)}
                      aria-label="Open contents navigation"
                      className="flex items-center gap-2 h-10 px-3.5 rounded-full bg-[#181F2F]/92 text-white border border-white/15 shadow-[0_8px_24px_rgba(0,0,0,0.35)] backdrop-blur-xl active:scale-95 transition-transform cursor-pointer"
                    >
                      <div className="flex items-center gap-[3px]">
                        {CONTENTS_ENTRIES.map((entry, idx) => (
                          <span
                            key={entry.id}
                            className={`w-[2.5px] rounded-full transition-all duration-300 ${
                              activeIndex === idx
                                ? 'h-3.5 bg-[#873FFF]'
                                : 'h-1.5 bg-white/35'
                            }`}
                          />
                        ))}
                      </div>
                      <span className="font-heading font-semibold text-[11px] uppercase tracking-[0.12em] text-white/95">
                        Contents
                      </span>
                      <span className="font-mono text-[10px] text-white/70 bg-white/10 px-1.5 py-0.5 rounded-full font-medium">
                        0{activeIndex + 1}
                      </span>
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* DESKTOP TRIGGER: Right-Anchored Vertical Scrubber HUD */}
              <div className="hidden sm:block fixed top-1/2 -translate-y-1/2 right-6 md:right-8 z-40">
                <button
                  type="button"
                  onClick={() => setIsOpen(true)}
                  aria-label="Open contents navigation"
                  title="Contents"
                  className="group relative w-[40px] h-[136px] rounded-2xl bg-[#F7F7F5]/90 border border-black/[0.08] shadow-[0_12px_36px_rgba(0,0,0,0.12)] backdrop-blur-xl flex flex-col items-center justify-center gap-[7px] cursor-pointer transition-transform hover:scale-105 active:scale-95"
                >
                  <div className="flex flex-col items-center justify-center gap-[7px]">
                    {CONTENTS_ENTRIES.map((entry, idx) => {
                      const isActive = activeIndex === idx;
                      return (
                        <motion.span
                          key={entry.id}
                          layout
                          animate={{
                            height: isActive ? 26 : 8,
                            backgroundColor: isActive ? '#873FFF' : '#A3A3A3',
                            opacity: isActive ? 1 : 0.45,
                          }}
                          transition={{
                            type: 'spring',
                            stiffness: 550,
                            damping: 35,
                          }}
                          className="w-[4px] rounded-full inline-block"
                        />
                      );
                    })}
                  </div>

                  {/* Hover tooltip for desktop */}
                  <span className="pointer-events-none absolute right-[50px] top-1/2 -translate-y-1/2 px-2.5 py-1 rounded-lg bg-[#181F2F] text-white text-[11px] font-mono uppercase tracking-wider opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap shadow-md">
                    Contents
                  </span>
                </button>
              </div>
            </motion.div>
          ) : (
            /* ==============================================================
               OPEN STATE: LUXURY BOTTOM SHEET ON MOBILE / FLOATING CARD ON DESKTOP
               - Clean silk background (#F7F7F5)
               - Native iOS safe-area bottom padding (hugs content, NO dead void)
               - Tactile rounded rows with active indicators
               ============================================================== */
            <div
              key="open-card-container"
              className="fixed inset-x-0 bottom-0 sm:bottom-auto sm:inset-x-auto sm:right-6 md:right-8 sm:top-1/2 sm:-translate-y-1/2 z-50 pointer-events-none flex justify-center"
            >
              <motion.div
                initial={{ opacity: 0, y: 24, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 24, scale: 0.98 }}
                transition={{
                  duration: 0.22,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="pointer-events-auto w-full sm:w-[364px] max-h-[85vh] sm:max-h-[88vh] bg-[#F7F7F5] text-[#181F2F] rounded-t-[28px] sm:rounded-2xl shadow-[0_-16px_48px_rgba(0,0,0,0.18),0_12px_36px_rgba(0,0,0,0.12)] border-t sm:border border-black/[0.08] backdrop-blur-2xl flex flex-col overflow-hidden will-change-transform transform-gpu"
              >
                {/* Mobile Drag Indicator Handle */}
                <div className="sm:hidden w-full pt-3 pb-1 flex justify-center items-center">
                  <div className="w-10 h-1 rounded-full bg-black/20" />
                </div>

                {/* Header: Title + Active Counter + Circular Close Button */}
                <div className="px-5 pt-2 sm:pt-4 pb-3 flex items-center justify-between select-none shrink-0 border-b border-black/[0.05]">
                  <div className="flex items-center gap-2">
                    <h3 className="font-heading font-semibold text-[16px] sm:text-[17px] text-[#181F2F] tracking-tight">
                      Contents
                    </h3>
                    <span className="font-mono text-[11px] text-neutral-500 font-medium">
                      0{activeIndex + 1} / 0{CONTENTS_ENTRIES.length}
                    </span>
                  </div>

                  <button
                    type="button"
                    onClick={() => setIsOpen(false)}
                    aria-label="Close contents"
                    className="w-7 h-7 rounded-full bg-black/5 hover:bg-black/10 active:scale-90 flex items-center justify-center text-[#181F2F] transition-all cursor-pointer"
                  >
                    <X className="w-4 h-4 stroke-[2.2]" />
                  </button>
                </div>

                {/* 6 Content Rows with Clean Thumbnails & Native Scrolling */}
                <div className="px-3 py-2 space-y-1.5 overflow-y-auto overscroll-contain pb-8 sm:pb-3 no-scrollbar">
                  {CONTENTS_ENTRIES.map((entry, idx) => {
                    const isActive = activeIndex === idx;
                    return (
                      <motion.div
                        key={entry.id}
                        initial={{ opacity: 0, y: 6 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{
                          delay: idx * 0.02,
                          duration: 0.16,
                          ease: [0.16, 1, 0.3, 1],
                        }}
                      >
                        <button
                          type="button"
                          onClick={() => handleNavigateTo(entry.anchor, entry.id)}
                          onMouseEnter={() => setHoveredIdx(idx)}
                          onMouseLeave={() => setHoveredIdx(null)}
                          className={`group w-full p-2 rounded-xl flex items-center gap-3 transition-all duration-150 cursor-pointer text-left ${
                            isActive
                              ? 'bg-white shadow-[0_2px_10px_rgba(0,0,0,0.06)] border border-black/[0.08]'
                              : 'bg-transparent hover:bg-black/[0.03] active:bg-black/[0.06] border border-transparent'
                          }`}
                        >
                          {/* Clean Photographic Thumbnail */}
                          <div className="relative w-[64px] h-[42px] sm:w-[72px] sm:h-[46px] rounded-lg overflow-hidden shrink-0 bg-[#E8E8E4] border border-black/[0.06] shadow-2xs">
                            <img
                              src={entry.image}
                              alt={entry.title}
                              className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                              loading="lazy"
                            />
                          </div>

                          {/* Title & Subtitle */}
                          <div className="flex-1 min-w-0 pr-1">
                            <span className="font-heading font-medium text-[13.5px] sm:text-[14px] text-[#181F2F] tracking-tight block truncate">
                              {entry.title}
                            </span>
                            <p className="font-body text-[11px] sm:text-[12px] text-neutral-500 line-clamp-1 mt-0.5">
                              {entry.subtitle}
                            </p>
                          </div>

                          {/* Active / Index Badge */}
                          <div className="shrink-0 flex items-center pr-1 select-none">
                            {isActive ? (
                              <span className="px-2 py-0.5 rounded-md bg-[#873FFF]/10 text-[#873FFF] font-mono text-[10px] font-semibold tracking-wider">
                                ACTIVE
                              </span>
                            ) : (
                              <span className="font-mono text-[11px] text-neutral-400">
                                0{idx + 1}
                              </span>
                            )}
                          </div>
                        </button>
                      </motion.div>
                    );
                  })}
                </div>
              </motion.div>
            </div>
          )}
        </AnimatePresence>
      </motion.div>
    </>
  );
}
