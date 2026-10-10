import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ListFilter, X, ChevronRight, Compass } from 'lucide-react';
import { CONTENTS_ENTRIES } from './contentsData';

function ThumbnailRenderer({ type }) {
  switch (type) {
    case 'hero-texture':
      return (
        <div className="relative w-12 h-12 rounded-xl overflow-hidden bg-gradient-to-br from-[#873FFF] via-[#5B21B6] to-[#1E1145] p-1 flex items-center justify-center border border-white/10 shadow-inner group-hover:scale-105 transition-transform duration-300">
          <div className="absolute inset-0 opacity-40 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-white via-transparent to-transparent" />
          <div className="w-6 h-6 rounded-lg bg-white/10 backdrop-blur-sm border border-white/20 flex items-center justify-center">
            <span className="w-2 h-2 rounded-full bg-[#D5F278] shadow-[0_0_8px_#D5F278]" />
          </div>
        </div>
      );
    case 'interface-demo':
      return (
        <div className="w-12 h-12 rounded-xl bg-[#0F141F] border border-white/10 p-1.5 flex flex-col justify-between group-hover:scale-105 transition-transform duration-300 shadow-inner">
          <div className="flex items-center gap-1">
            <span className="w-1.5 h-1.5 rounded-full bg-[#FF5F56]" />
            <span className="w-1.5 h-1.5 rounded-full bg-[#FFBD2E]" />
            <span className="w-1.5 h-1.5 rounded-full bg-[#27C93F]" />
          </div>
          <div className="space-y-1">
            <div className="w-7 h-1.5 rounded-sm bg-white/20" />
            <div className="w-9 h-1.5 rounded-sm bg-[#873FFF]/50" />
          </div>
        </div>
      );
    case 'nodes-orbit':
      return (
        <div className="w-12 h-12 rounded-xl bg-[#0A0D14] border border-white/10 relative flex items-center justify-center group-hover:scale-105 transition-transform duration-300">
          <div className="w-8 h-8 rounded-full border border-dashed border-white/20 animate-[spin_12s_linear_infinite]" />
          <div className="absolute w-2.5 h-2.5 rounded-full bg-[#873FFF] shadow-[0_0_8px_#873FFF]" />
          <div className="absolute top-2 right-2 w-1.5 h-1.5 rounded-full bg-[#D5F278]" />
          <div className="absolute bottom-2 left-2 w-1.5 h-1.5 rounded-full bg-white/40" />
        </div>
      );
    case 'bento-grid':
      return (
        <div className="w-12 h-12 rounded-xl bg-[#0F131D] border border-white/10 p-1.5 grid grid-cols-2 gap-1 group-hover:scale-105 transition-transform duration-300">
          <div className="rounded bg-white/10" />
          <div className="rounded bg-[#873FFF]/40" />
          <div className="rounded bg-[#D5F278]/30" />
          <div className="rounded bg-white/15" />
        </div>
      );
    case 'vault-safe':
      return (
        <div className="w-12 h-12 rounded-xl bg-[#0D121B] border border-white/10 flex items-center justify-center relative group-hover:scale-105 transition-transform duration-300">
          <div className="w-7 h-7 rounded border border-white/20 flex items-center justify-center">
            <div className="w-3.5 h-3.5 rounded-full border border-dashed border-[#D5F278] flex items-center justify-center">
              <span className="w-1 h-1 rounded-full bg-[#D5F278]" />
            </div>
          </div>
        </div>
      );
    case 'terminal-crop':
      return (
        <div className="w-12 h-12 rounded-xl bg-black border border-white/10 p-1.5 flex flex-col justify-between font-mono text-[7px] text-[#D5F278] group-hover:scale-105 transition-transform duration-300">
          <div className="flex items-center gap-0.5 text-white/40">
            <span>&gt;_</span>
            <span className="w-1.5 h-0.5 bg-white/40" />
          </div>
          <div className="text-[6.5px] text-white/80 leading-none">./run.sh</div>
        </div>
      );
    case 'question-tile':
    default:
      return (
        <div className="w-12 h-12 rounded-xl bg-[#090C12] border border-white/10 flex items-center justify-center font-heading font-medium text-lg text-white/90 group-hover:scale-105 transition-transform duration-300 shadow-inner">
          ?
        </div>
      );
  }
}

export default function ContentsPopover({
  isOpen: controlledIsOpen,
  onOpenChange,
  showFloatingButton = true,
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
  const popoverRef = useRef(null);

  // ScrollSpy to track currently visible section
  useEffect(() => {
    const handleScroll = () => {
      const scrollPos = window.scrollY + 260;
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

  return (
    <>
      {/* Floating Quick Navigation Trigger Capsule (Bottom Right HUD) */}
      {showFloatingButton && (
        <div className="fixed bottom-6 right-6 z-40">
          <motion.button
            type="button"
            onClick={() => setIsOpen(!isOpen)}
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.96 }}
            aria-label="Toggle Contents Navigation"
            aria-expanded={isOpen}
            className="flex items-center gap-2.5 px-4 py-2.5 rounded-full bg-[#181F2F]/90 hover:bg-[#181F2F] text-white border border-white/15 backdrop-blur-xl shadow-[0_16px_36px_rgba(0,0,0,0.35)] cursor-pointer select-none transition-colors group"
          >
            <span className="w-2 h-2 rounded-full bg-[#D5F278] shadow-[0_0_8px_#D5F278] animate-pulse" />
            <Compass className="w-4 h-4 text-[#D5F278] group-hover:rotate-45 transition-transform duration-300" />
            <span className="font-heading font-semibold text-xs tracking-wider uppercase">
              Contents
            </span>
            <span className="text-[10px] font-mono text-white/50 px-1.5 py-0.5 rounded bg-white/10">
              {CONTENTS_ENTRIES.findIndex((e) => e.id === activeSection) + 1}/
              {CONTENTS_ENTRIES.length}
            </span>
          </motion.button>
        </div>
      )}

      {/* Backdrop overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setIsOpen(false)}
            className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm"
          />
        )}
      </AnimatePresence>

      {/* Modal / Popover Content Card */}
      <AnimatePresence>
        {isOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 pointer-events-none">
            <motion.div
              ref={popoverRef}
              initial={{ opacity: 0, scale: 0.92, y: 24 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.92, y: 24 }}
              transition={{
                type: 'spring',
                stiffness: 320,
                damping: 26,
              }}
              className="pointer-events-auto w-full max-w-[540px] max-h-[85vh] bg-[#0E131F]/95 backdrop-blur-2xl border border-white/15 rounded-[24px] shadow-[0_32px_80px_rgba(0,0,0,0.6)] flex flex-col overflow-hidden text-white"
            >
              {/* Header */}
              <div className="px-6 py-4 border-b border-white/10 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-7 h-7 rounded-lg bg-[#873FFF]/20 border border-[#873FFF]/30 flex items-center justify-center">
                    <ListFilter className="w-4 h-4 text-[#D5F278]" />
                  </div>
                  <div>
                    <h3 className="font-heading font-semibold text-base text-white tracking-tight">
                      Table of Contents
                    </h3>
                    <p className="font-body text-xs text-white/50">
                      Explore Amethyst architecture & systems
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => setIsOpen(false)}
                  className="w-8 h-8 rounded-full bg-white/5 hover:bg-white/15 flex items-center justify-center text-white/70 hover:text-white transition-colors cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* Entries List */}
              <div className="p-3 sm:p-4 space-y-1.5 overflow-y-auto overscroll-contain">
                {CONTENTS_ENTRIES.map((entry, idx) => {
                  const isActive = activeSection === entry.id;
                  return (
                    <motion.div
                      key={entry.id}
                      initial={{ opacity: 0, x: -12 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: idx * 0.035 }}
                    >
                      <button
                        type="button"
                        onClick={() => handleNavigateTo(entry.anchor, entry.id)}
                        className={`group w-full p-2.5 sm:p-3 rounded-2xl flex items-center gap-3.5 transition-all duration-200 cursor-pointer text-left border ${
                          isActive
                            ? 'bg-[#182133] border-[#873FFF]/50 shadow-[0_4px_20px_rgba(135,63,255,0.15)]'
                            : 'bg-white/[0.02] hover:bg-white/[0.06] border-white/[0.05] hover:border-white/15'
                        }`}
                      >
                        {/* Left: Rich Visual Thumbnail */}
                        <div className="shrink-0">
                          <ThumbnailRenderer type={entry.thumbnailType} />
                        </div>

                        {/* Center: Label & One-line description */}
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-2 mb-0.5">
                            <span
                              className={`font-heading font-semibold text-sm tracking-tight transition-colors ${
                                isActive
                                  ? 'text-white'
                                  : 'text-white/90 group-hover:text-white'
                              }`}
                            >
                              {entry.label}
                            </span>
                            <span className="font-mono text-[10px] uppercase tracking-wider px-1.5 py-0.2 rounded bg-white/10 text-white/60">
                              {entry.badge}
                            </span>
                            {isActive && (
                              <span className="w-1.5 h-1.5 rounded-full bg-[#D5F278] shadow-[0_0_6px_#D5F278] animate-pulse" />
                            )}
                          </div>
                          <p className="font-body text-xs text-white/60 line-clamp-1 group-hover:text-white/80 transition-colors">
                            {entry.description}
                          </p>
                        </div>

                        {/* Right: Jump Arrow */}
                        <div className="shrink-0 opacity-40 group-hover:opacity-100 group-hover:translate-x-0.5 transition-all">
                          <ChevronRight className="w-4 h-4 text-white" />
                        </div>
                      </button>
                    </motion.div>
                  );
                })}
              </div>

              {/* Footer bar */}
              <div className="px-6 py-3 border-t border-white/10 bg-black/20 flex items-center justify-between text-xs font-mono text-white/40">
                <span>PRESS ESC TO CLOSE</span>
                <span className="text-[#D5F278]">7 ARCHITECTURE LAYERS</span>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
