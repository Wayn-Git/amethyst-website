import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X } from 'lucide-react';
import { CONTENTS_ENTRIES } from './contentsData';

const FLUID_EASE = [0.22, 1, 0.36, 1];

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

  // ScrollSpy to track currently visible section among the entries
  useEffect(() => {
    const handleScroll = () => {
      if (typeof window !== 'undefined') {
        setHasScrolled(window.scrollY > 60);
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
      {/* Fluid Backdrop Overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.28, ease: FLUID_EASE }}
            onClick={() => setIsOpen(false)}
            className="fixed inset-0 z-40 bg-black/35 backdrop-blur-[2px]"
          />
        )}
      </AnimatePresence>

      <div className="contents-navigation-root">
        {/* CLOSED TRIGGER HUD */}
        <AnimatePresence>
          {!isOpen && (
            <motion.div
              key="closed-trigger"
              initial={{ opacity: 0, x: 14, scale: 0.96 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              exit={{ opacity: 0, x: 14, scale: 0.96 }}
              transition={{ duration: 0.34, ease: FLUID_EASE }}
              className="select-none"
            >
              {/* MOBILE TRIGGER: Floating Glassmorphic Pill */}
              <AnimatePresence>
                {hasScrolled && (
                  <motion.div
                    initial={{ opacity: 0, y: 16, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 16, scale: 0.95 }}
                    transition={{ duration: 0.32, ease: FLUID_EASE }}
                    className="sm:hidden fixed bottom-5 right-4 z-40"
                  >
                    <button
                      type="button"
                      onClick={() => setIsOpen(true)}
                      aria-label="Open contents navigation"
                      className="flex items-center gap-2.5 h-11 px-4 rounded-control bg-surface text-white border border-white/15 shadow-[0_8px_24px_rgba(0,0,0,0.3)] backdrop-blur-xl active:scale-95 transition-transform duration-150 cursor-pointer"
                    >
                      <div className="flex items-center gap-[3px]">
                        {CONTENTS_ENTRIES.map((entry, idx) => (
                          <span
                            key={entry.id}
                            className={`w-[2.5px] rounded-indicator transition-[height,background-color] duration-300 ${
                              activeIndex === idx
                                ? 'h-3.5 bg-brand'
                                : 'h-1.5 bg-white/35'
                            }`}
                          />
                        ))}
                      </div>
                      <span className="font-heading font-semibold text-micro uppercase tracking-[0.12em] text-white">
                        Contents
                      </span>
                      <span className="font-mono text-micro text-white/80 bg-white/15 px-1.5 py-0.5 rounded-tag font-medium">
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
                  className="group relative w-[42px] h-[138px] rounded-card bg-canvas border border-black/[0.08] shadow-[0_12px_36px_rgba(0,0,0,0.12)] backdrop-blur-xl flex flex-col items-center justify-center gap-[7px] cursor-pointer transition-transform duration-200 hover:scale-105 active:scale-95"
                >
                  <div className="flex flex-col items-center justify-center gap-[7px]">
                    {CONTENTS_ENTRIES.map((entry, idx) => {
                      const isActive = activeIndex === idx;
                      return (
                        <motion.span
                          key={entry.id}
                          animate={{
                            scaleY: isActive ? 2.4 : 1,
                            backgroundColor: isActive ? '#873FFF' : '#A3A3A3',
                            opacity: isActive ? 1 : 0.45,
                          }}
                          transition={{
                            duration: 0.35,
                            ease: FLUID_EASE,
                          }}
                          className="w-[4px] h-[9px] rounded-indicator inline-block origin-center"
                        />
                      );
                    })}
                  </div>

                  <span className="pointer-events-none absolute right-[52px] top-1/2 -translate-y-1/2 px-2.5 py-1 rounded-lg bg-surface text-white text-micro font-mono uppercase tracking-wider opacity-0 group-hover:opacity-100 transition-opacity duration-200 whitespace-nowrap shadow-md">
                    Contents
                  </span>
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* OPEN PANEL: Fluid Silk Slide & Stagger */}
        <AnimatePresence>
          {isOpen && (
            <div
              key="open-card-container"
              className="fixed inset-x-0 bottom-0 sm:bottom-auto sm:inset-x-auto sm:right-6 md:right-8 sm:top-1/2 sm:-translate-y-1/2 z-50 pointer-events-none flex justify-center"
            >
              <motion.div
                initial={{ opacity: 0, x: 24, y: 12, scale: 0.97 }}
                animate={{ opacity: 1, x: 0, y: 0, scale: 1 }}
                exit={{ opacity: 0, x: 20, y: 10, scale: 0.97 }}
                transition={{ duration: 0.38, ease: FLUID_EASE }}
                className="pointer-events-auto w-full sm:w-[370px] max-h-[85vh] sm:max-h-[88vh] bg-canvas text-ink rounded-t-card sm:rounded-card shadow-[0_20px_50px_-10px_rgba(0,0,0,0.18)] border-t sm:border border-black/[0.08] backdrop-blur-2xl flex flex-col overflow-hidden will-change-transform transform-gpu"
              >
                {/* Mobile Drag Handle */}
                <div className="sm:hidden w-full pt-3 pb-1 flex justify-center items-center">
                  <div className="w-10 h-1 rounded-sm bg-black/20" />
                </div>

                {/* Header */}
                <div className="px-5 pt-3 sm:pt-4 pb-3 flex items-center justify-between select-none shrink-0 border-b border-black/[0.05]">
                  <div className="flex items-center gap-2">
                    <h3 className="font-heading font-semibold text-body text-ink tracking-tight">
                      Contents
                    </h3>
                    <span className="font-mono text-micro text-neutral-500 font-medium">
                      0{activeIndex + 1} / 0{CONTENTS_ENTRIES.length}
                    </span>
                  </div>

                  <button
                    type="button"
                    onClick={() => setIsOpen(false)}
                    aria-label="Close contents"
                    className="w-8 h-8 rounded-control bg-black/5 hover:bg-black/10 active:scale-95 flex items-center justify-center text-ink transition-[background-color,transform] duration-150 cursor-pointer"
                  >
                    <X className="w-4 h-4 stroke-[2.2]" aria-hidden="true" />
                  </button>
                </div>

                {/* Content Rows (No ACTIVE tag, fluid staggered arrival) */}
                <motion.div
                  initial="hidden"
                  animate="visible"
                  variants={{
                    hidden: {},
                    visible: {
                      transition: {
                        staggerChildren: 0.035,
                        delayChildren: 0.04,
                      },
                    },
                  }}
                  className="px-3 py-2 space-y-1.5 overflow-y-auto overscroll-contain pb-8 sm:pb-3 no-scrollbar"
                >
                  {CONTENTS_ENTRIES.map((entry, idx) => {
                    const isActive = activeIndex === idx;
                    return (
                      <motion.div
                        key={entry.id}
                        variants={{
                          hidden: { opacity: 0, x: 10 },
                          visible: {
                            opacity: 1,
                            x: 0,
                            transition: { duration: 0.34, ease: FLUID_EASE },
                          },
                        }}
                      >
                        <button
                          type="button"
                          onClick={() => handleNavigateTo(entry.anchor, entry.id)}
                          className={`group w-full p-2.5 rounded-control flex items-center gap-3 transition-[background-color,border-color,transform] duration-200 cursor-pointer text-left active:scale-[0.985] ${
                            isActive
                              ? 'bg-white border border-black/[0.08]'
                              : 'bg-transparent hover:bg-black/[0.035] active:bg-black/[0.06] border border-transparent'
                          }`}
                        >
                          {/* Photographic Thumbnail */}
                          <div className="relative w-[64px] h-[42px] sm:w-[72px] sm:h-[46px] rounded-control overflow-hidden shrink-0 bg-canvas-subtle border border-black/[0.06] shadow-2xs">
                            <img
                              src={entry.image}
                              alt={entry.title}
                              className="w-full h-full object-cover"
                              loading="lazy"
                            />
                          </div>

                          {/* Title & Subtitle */}
                          <div className="flex-1 min-w-0 pr-1">
                            <span className="font-heading font-medium text-sm sm:text-base text-ink tracking-tight block truncate">
                              {entry.title}
                            </span>
                            <p className="font-body text-micro sm:text-xs text-neutral-500 line-clamp-1 mt-0.5">
                              {entry.subtitle}
                            </p>
                          </div>

                          {/* Clean Numeric Index Only */}
                          <div className="shrink-0 flex items-center pr-1.5 select-none">
                            <span
                              className={`font-mono text-micro transition-colors duration-200 ${
                                isActive
                                  ? 'text-ink font-semibold'
                                  : 'text-neutral-400 group-hover:text-neutral-600'
                              }`}
                            >
                              0{idx + 1}
                            </span>
                          </div>
                        </button>
                      </motion.div>
                    );
                  })}
                </motion.div>
              </motion.div>
            </div>
          )}
        </AnimatePresence>
      </div>
    </>
  );
}
