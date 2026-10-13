import { useState, useEffect, useRef } from 'react';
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
  const [hoveredIdx, setHoveredIdx] = useState(null);
  const popoverRef = useRef(null);

  // ScrollSpy to track currently visible section among the 5 entries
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
      {/* Dim backdrop when open (clicking outside closes) */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22, ease: 'easeOut' }}
            onClick={() => setIsOpen(false)}
            className="fixed inset-0 z-40 bg-black/15 backdrop-blur-[2px]"
          />
        )}
      </AnimatePresence>

      <AnimatePresence mode="wait">
        {!isOpen ? (
          /* ==============================================================
             CLOSED STATE: VERTICAL SEGMENTED PILL (Right-anchored HUD)
             Matches reference: 40px width x ~130px height, #F1F0E9 bg,
             5 vertical dashes with current section dynamically elongated.
             ============================================================== */
          <motion.div
            key="closed-pill"
            initial={{ opacity: 0, scale: 0.85, x: 12 }}
            animate={{ opacity: 1, scale: 1, x: 0 }}
            exit={{ opacity: 0, scale: 0.85, x: 12 }}
            transition={{
              type: 'spring',
              stiffness: 380,
              damping: 26,
            }}
            className="fixed right-3 sm:right-6 md:right-8 top-1/2 -translate-y-1/2 z-40 transition-all duration-300 contents-trigger-widget"
          >
            <motion.button
              type="button"
              onClick={() => setIsOpen(true)}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              aria-label="Open contents navigation"
              title="Contents"
              className="group relative w-[40px] h-[130px] rounded-[20px] bg-[#F1F0E9] border border-black/[0.05] shadow-[0_8px_24px_rgba(0,0,0,0.06),0_2px_6px_rgba(0,0,0,0.04)] flex flex-col items-center justify-center gap-[7px] cursor-pointer select-none transition-shadow hover:shadow-[0_12px_32px_rgba(0,0,0,0.12)]"
            >
              {CONTENTS_ENTRIES.map((entry, idx) => {
                const isActive = activeIndex === idx;
                return (
                  <motion.span
                    key={entry.id}
                    layout
                    animate={{
                      height: isActive ? 30 : 10,
                      backgroundColor: isActive ? '#403F3D' : '#696866',
                      opacity: isActive ? 1 : 0.65,
                    }}
                    transition={{
                      type: 'spring',
                      stiffness: 420,
                      damping: 30,
                    }}
                    className="w-[5px] rounded-full inline-block"
                  />
                );
              })}

              {/* Subtle hover tooltip showing "Contents" */}
              <span className="pointer-events-none absolute right-[50px] top-1/2 -translate-y-1/2 px-2.5 py-1 rounded-lg bg-[#181F2F] text-white text-[11px] font-mono uppercase tracking-wider opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap shadow-md">
                Contents
              </span>
            </motion.button>
          </motion.div>
        ) : (
          /* ==============================================================
             OPEN STATE: EXPANDED CONTENTS CARD (Right-anchored Dialog)
             Matches reference: #E8E7E6 container, rounded-2xl, "Contents" + ✕,
             5 items with photographic thumbnails, title, and subtitle.
             ============================================================== */
          <div
            key="open-card-container"
            className="fixed right-3 sm:right-6 md:right-8 top-1/2 -translate-y-1/2 z-50 pointer-events-none max-sm:inset-x-3 max-sm:right-auto max-sm:left-3"
          >
            <motion.div
              ref={popoverRef}
              initial={{ opacity: 0, scale: 0.92, x: 20 }}
              animate={{ opacity: 1, scale: 1, x: 0 }}
              exit={{ opacity: 0, scale: 0.92, x: 20 }}
              transition={{
                type: 'spring',
                stiffness: 340,
                damping: 28,
                mass: 0.85,
              }}
              className="pointer-events-auto w-full sm:w-[358px] max-w-[calc(100vw-24px)] max-h-[88vh] bg-[#E8E7E6] text-[#181F2F] rounded-[24px] shadow-[0_24px_60px_-10px_rgba(0,0,0,0.22),0_10px_20px_rgba(0,0,0,0.08)] border border-black/[0.06] flex flex-col overflow-hidden"
            >
              {/* Header: "Contents" on left, "✕" on right */}
              <div className="px-5 pt-5 pb-3 flex items-center justify-between select-none shrink-0">
                <h2 className="font-heading font-medium text-base sm:text-[17px] text-[#181F2F] tracking-tight">
                  Contents
                </h2>

                <button
                  type="button"
                  onClick={() => setIsOpen(false)}
                  aria-label="Close contents"
                  className="w-7 h-7 rounded-full flex items-center justify-center text-[#181F2F]/80 hover:text-[#181F2F] hover:bg-black/5 active:scale-95 transition-all cursor-pointer"
                >
                  <X className="w-4 h-4 stroke-[2.2]" />
                </button>
              </div>

              {/* 5 Content Rows matching reference screenshot */}
              <div className="px-3 pb-4 space-y-1 overflow-y-auto overscroll-contain max-h-[calc(88vh-70px)]">
                {CONTENTS_ENTRIES.map((entry, idx) => {
                  const isActive = activeIndex === idx;
                  return (
                    <motion.div
                      key={entry.id}
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{
                        delay: idx * 0.035,
                        duration: 0.24,
                        ease: [0.16, 1, 0.3, 1],
                      }}
                    >
                      <button
                        type="button"
                        onClick={() => handleNavigateTo(entry.anchor, entry.id)}
                        onMouseEnter={() => setHoveredIdx(idx)}
                        onMouseLeave={() => setHoveredIdx(null)}
                        className={`group w-full p-2 rounded-2xl flex items-center gap-3.5 transition-colors duration-150 cursor-pointer text-left ${
                          isActive
                            ? 'bg-black/[0.06]'
                            : 'hover:bg-black/[0.04]'
                        }`}
                      >
                        {/* Left: Thumbnail (82px x 50px rounded) */}
                        <div className="relative w-[82px] h-[50px] rounded-[10px] overflow-hidden shrink-0 bg-[#d8d7d4] border border-black/[0.06] shadow-xs">
                          <img
                            src={entry.image}
                            alt={entry.title}
                            className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                            loading="lazy"
                          />
                        </div>

                        {/* Right: Title & Subtitle */}
                        <div className="flex-1 min-w-0 pr-1">
                          <div className="flex items-center gap-2">
                            <span className="font-heading font-medium text-[14px] text-[#181F2F] tracking-tight">
                              {entry.title}
                            </span>
                            {isActive && (
                              <span className="w-1.5 h-1.5 rounded-full bg-[#873FFF] shadow-[0_0_6px_#873FFF]" />
                            )}
                          </div>
                          <p className="font-body text-[12px] text-[#696866] line-clamp-1 mt-0.5">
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
    </>
  );
}
