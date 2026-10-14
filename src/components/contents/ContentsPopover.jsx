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
               CLOSED STATE: RESPONSIVE TRIGGER WIDGET (Zero circle indicators)
               - Desktop: Right-anchored vertical rectangular dash bar
               - Mobile: Compact bottom-right floating pill
               ============================================================== */
            <motion.div
              key="closed-pill"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
              className="fixed bottom-6 right-4 sm:bottom-auto sm:right-6 md:right-8 sm:top-1/2 sm:-translate-y-1/2 z-40 select-none"
            >
              <button
                type="button"
                onClick={() => setIsOpen(true)}
                aria-label="Open contents navigation"
                title="Contents"
                className="group relative w-11 h-11 sm:w-[40px] sm:h-[130px] rounded-xl bg-[#F1F0E9] border border-black/[0.08] shadow-[0_8px_24px_rgba(0,0,0,0.08)] flex flex-row sm:flex-col items-center justify-center gap-1.5 sm:gap-[7px] cursor-pointer transition-transform hover:scale-105 active:scale-95"
              >
                {/* On desktop: 5 vertical rectangular dashes (NO CIRCLES) */}
                <div className="hidden sm:flex flex-col items-center justify-center gap-[7px]">
                  {CONTENTS_ENTRIES.map((entry, idx) => {
                    const isActive = activeIndex === idx;
                    return (
                      <motion.span
                        key={entry.id}
                        layout
                        animate={{
                          height: isActive ? 30 : 10,
                          backgroundColor: isActive ? '#181F2F' : '#8E8E93',
                          opacity: isActive ? 1 : 0.6,
                        }}
                        transition={{
                          type: 'spring',
                          stiffness: 550,
                          damping: 35,
                        }}
                        className="w-[4px] rounded-[1.5px] inline-block"
                      />
                    );
                  })}
                </div>

                {/* On mobile: Compact rectangular micro-bars (NO CIRCLES) */}
                <div className="sm:hidden flex items-center gap-1">
                  <span className="w-2.5 h-1 rounded-[1px] bg-[#181F2F]" />
                  <span className="w-2.5 h-1 rounded-[1px] bg-[#181F2F]/60" />
                  <span className="w-2.5 h-1 rounded-[1px] bg-[#181F2F]/30" />
                </div>

                {/* Hover tooltip for desktop */}
                <span className="hidden sm:inline-block pointer-events-none absolute right-[50px] top-1/2 -translate-y-1/2 px-2.5 py-1 rounded-lg bg-[#181F2F] text-white text-[11px] font-mono uppercase tracking-wider opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap shadow-md">
                  Contents
                </span>
              </button>
            </motion.div>
          ) : (
            /* ==============================================================
               OPEN STATE: FAST, SILKY EXPANDED CONTENTS CARD (Zero circle indicators)
               ============================================================== */
            <div
              key="open-card-container"
              className="fixed inset-x-0 bottom-0 sm:bottom-auto sm:inset-x-auto sm:right-6 md:right-8 sm:top-1/2 sm:-translate-y-1/2 z-50 pointer-events-none flex justify-center"
            >
              <motion.div
                initial={{ opacity: 0, y: 12, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 12, scale: 0.98 }}
                transition={{
                  duration: 0.18,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="pointer-events-auto w-full sm:w-[358px] max-h-[82vh] sm:max-h-[88vh] bg-[#F1F0E9] text-[#181F2F] rounded-t-2xl sm:rounded-2xl shadow-[0_24px_60px_-10px_rgba(0,0,0,0.25),0_10px_20px_rgba(0,0,0,0.08)] border border-black/[0.08] flex flex-col overflow-hidden will-change-transform transform-gpu"
              >
                {/* Mobile Drag Indicator Handle (Rectangular Bar) */}
                <div className="sm:hidden w-full pt-3 pb-1 flex justify-center items-center">
                  <div className="w-10 h-1 rounded-[1px] bg-black/15" />
                </div>

                {/* Header: Title + Close Button */}
                <div className="px-5 pt-3 sm:pt-5 pb-3 flex items-center justify-between select-none shrink-0">
                  <h3 className="font-heading font-semibold text-base sm:text-[17px] text-[#181F2F] tracking-tight">
                    Contents
                  </h3>

                  <button
                    type="button"
                    onClick={() => setIsOpen(false)}
                    aria-label="Close contents"
                    className="w-8 h-8 rounded-xl flex items-center justify-center text-[#181F2F]/80 hover:text-[#181F2F] hover:bg-black/5 active:scale-95 transition-all cursor-pointer"
                  >
                    <X className="w-4 h-4 stroke-[2.2]" />
                  </button>
                </div>

                {/* 5 Content Rows with Thumbnails & Smooth Navigation (Zero Circles) */}
                <div className="px-3 pb-5 sm:pb-4 space-y-1.5 overflow-y-auto overscroll-contain max-h-[calc(78vh-70px)] sm:max-h-[calc(88vh-70px)]">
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
                          className={`group w-full p-2.5 rounded-xl flex items-center gap-3.5 transition-colors duration-150 cursor-pointer text-left ${
                            isActive
                              ? 'bg-black/[0.07]'
                              : 'hover:bg-black/[0.04] active:bg-black/[0.08]'
                          }`}
                        >
                          {/* Thumbnail */}
                          <div className="relative w-[76px] h-[48px] sm:w-[82px] sm:h-[50px] rounded-lg overflow-hidden shrink-0 bg-[#d8d7d4] border border-black/[0.06] shadow-2xs">
                            <img
                              src={entry.image}
                              alt={entry.title}
                              className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                              loading="lazy"
                            />
                          </div>

                          {/* Title & Subtitle with Rectangular Active Bar Accent (NO CIRCLE) */}
                          <div className="flex-1 min-w-0 pr-1">
                            <div className="flex items-center gap-2">
                              <span className="font-heading font-semibold text-[13.5px] sm:text-[14px] text-[#181F2F] tracking-tight">
                                {entry.title}
                              </span>
                              {isActive && (
                                <span className="w-1 h-3 rounded-[1px] bg-[#873FFF] shrink-0" />
                              )}
                            </div>
                            <p className="font-body text-[11.5px] sm:text-[12px] text-neutral-600 line-clamp-1 mt-0.5">
                              {entry.subtitle}
                            </p>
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
