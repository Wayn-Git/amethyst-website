import { useState, useEffect, useRef, useCallback } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  FileText,
  Calendar,
  Folder,
  CheckSquare,
  Sparkles,
  ArrowRight,
  Mail,
  Check,
} from 'lucide-react';
import OverviewCrystal from '../ui/OverviewCrystal';

// Chapter content matching the visual screenshot 1:1
const CHAPTERS = [
  {
    id: 'chapter-01',
    number: '01',
    eyebrow: 'LOCAL INTELLIGENCE',
    title: 'Your data, your machine.',
    description:
      'Keep your files, notes and context private. Amethyst runs locally, giving you full control of your data and compute.',
  },
  {
    id: 'chapter-02',
    number: '02',
    eyebrow: 'CONNECTED TOOLS',
    title: 'One runtime. Many capabilities.',
    description:
      'Models, tools, apps and your personal workflow — all working together in one place.',
  },
  {
    id: 'chapter-03',
    number: '03',
    eyebrow: 'AUTONOMOUS WORKFLOWS',
    title: 'Intelligence that acts.',
    description:
      'Give Amethyst a goal, and it handles the rest — searches, plans, executes and keeps you updated.',
  },
  {
    id: 'chapter-04',
    number: '04',
    eyebrow: 'YOUR ENVIRONMENT',
    title: 'Your workflow. Connected.',
    description:
      'Sync your calendar, email, tasks and devices. Everything you need, right where you work.',
  },
];

// Clean SVGs for Chapter 02 connected tools
function GitHubIcon({ className = 'w-5 h-5' }) {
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

function OpenAIIcon({ className = 'w-5 h-5' }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
      <path d="M22.282 9.821a5.985 5.985 0 0 0-.516-4.91 6.046 6.046 0 0 0-6.51-2.9A6.065 6.065 0 0 0 4.981 4.18a5.985 5.985 0 0 0-3.998 2.9 6.046 6.046 0 0 0 .743 7.097 5.98 5.98 0 0 0 .51 4.911 6.051 6.051 0 0 0 6.515 2.9A5.985 5.985 0 0 0 13.26 24a6.056 6.056 0 0 0 5.772-4.206 5.99 5.99 0 0 0 3.997-2.9 6.056 6.056 0 0 0-.747-7.073zM13.26 22.43a4.476 4.476 0 0 1-2.876-1.04l.141-.081 4.779-2.758a.795.795 0 0 0 .392-.681v-6.737l2.02 1.168a.071.071 0 0 1 .038.052v5.583a4.504 4.504 0 0 1-4.494 4.494zM3.6 18.304a4.47 4.47 0 0 1-.535-3.014l.142.085 4.783 2.759a.771.771 0 0 0 .78 0l5.843-3.369v2.332a.08.08 0 0 1-.033.064l-4.84 2.796a4.499 4.499 0 0 1-6.14-1.653zm-1.04-9.61a4.477 4.477 0 0 1 2.34-1.974v5.677a.78.78 0 0 0 .392.68l5.823 3.363-2.02 1.168a.075.075 0 0 1-.071 0l-4.83-2.791A4.504 4.504 0 0 1 2.56 8.694zm15.9-1.92l-4.78-2.76a.788.788 0 0 0-.78 0L7.056 7.377V5.045a.08.08 0 0 1 .033-.064l4.84-2.796a4.499 4.499 0 0 1 6.53 4.589zm2.98 4.105a4.477 4.477 0 0 1-.536 3.014l-.142-.085-4.783-2.759a.771.771 0 0 0-.78 0l-5.843 3.369V12.12a.08.08 0 0 1 .033-.064l4.84-2.796a4.499 4.499 0 0 1 6.14 1.653zm-8.877 1.046l2.323-1.341 2.323 1.341v2.683l-2.323 1.341-2.323-1.341z" />
    </svg>
  );
}

function GoogleDriveIcon({ className = 'w-5 h-5' }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
      <path fill="#4285F4" d="M14.5 14L8.5 3.5h7L21.5 14h-7z" />
      <path fill="#0F9D58" d="M8.5 3.5L2.5 14l3.5 6 6-10.5-3.5-6z" />
      <path fill="#FFBA00" d="M21.5 14l-3.5 6H6l3.5-6h12z" />
    </svg>
  );
}

function NotionIcon({ className = 'w-5 h-5' }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
      <path d="M4.459 4.208c.746.606 1.026.56 2.428.466l11.458-.84c1.12-.093 1.306-.56 1.026-1.026L18.452 1.36c-.467-.654-1.213-.887-2.333-.794L3.899 1.454c-.933.093-1.213.653-.84 1.213l1.4 1.541zm1.213 3.64v13.627c0 1.027.653 1.587 1.867 1.494l12.48-.934c1.027-.093 1.4-1.027 1.4-1.867V6.448c0-.84-.467-1.307-1.4-1.214l-12.48.934c-1.12.093-1.867.747-1.867 1.68zm11.2 1.493c.093.467 0 .934-.467.98l-.7.094v8.306c-.653.374-1.306.56-1.866.56-.934 0-1.214-.28-1.867-1.12l-3.36-5.133v4.946l1.12.28c.093.467-.187.934-.654.98l-2.426.187c-.094-.467 0-.934.466-.98l.747-.14V9.808l-1.027-.14c-.093-.467.187-.934.653-.98l2.614-.187 3.64 5.32V9.108l-.84-.14c-.093-.467.187-.934.653-.98l2.334-.187.04.56z" />
    </svg>
  );
}

function GmailIcon({ className = 'w-5 h-5' }) {
  return (
    <svg className={className} viewBox="0 0 24 24">
      <path fill="#4285F4" d="M2 5v14h4V10.2L12 15l6-4.8V19h4V5l-10 8L2 5z" />
      <path fill="#EA4335" d="M12 13.5L22 5.5V5H2v.5l10 8z" />
    </svg>
  );
}

export default function OverviewSection() {
  const [activeChapter, setActiveChapter] = useState(1); // Default to Chapter 02 matching screenshot
  const sectionRef = useRef(null);
  const isClickScrolling = useRef(false);

  // Scroll listener to update active chapter smoothly when scrolling through pinned distance
  useEffect(() => {
    const handleScroll = () => {
      const el = sectionRef.current;
      if (!el) return;

      const rect = el.getBoundingClientRect();
      const inView = rect.top <= window.innerHeight * 0.5 && rect.bottom >= window.innerHeight * 0.5;
      if (inView) {
        document.body.classList.add('in-overview-stage');
      } else {
        document.body.classList.remove('in-overview-stage');
      }

      if (isClickScrolling.current) return;
      const totalScrollable = el.offsetHeight - window.innerHeight;
      if (totalScrollable <= 0) return;

      const scrolledIntoSection = -rect.top;
      if (scrolledIntoSection < 0) {
        setActiveChapter(0);
        return;
      }
      if (scrolledIntoSection > totalScrollable) {
        setActiveChapter(3);
        return;
      }

      const progress = scrolledIntoSection / totalScrollable;
      const nextIndex = Math.min(3, Math.max(0, Math.floor(progress * 4)));
      setActiveChapter(nextIndex);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();

    return () => {
      window.removeEventListener('scroll', handleScroll);
      document.body.classList.remove('in-overview-stage');
    };
  }, []);

  const handleChapterClick = useCallback((index) => {
    isClickScrolling.current = true;
    setActiveChapter(index);

    const el = sectionRef.current;
    if (el) {
      const totalScrollable = el.offsetHeight - window.innerHeight;
      const targetScroll = el.offsetTop + (index + 0.35) * (totalScrollable / 4);
      window.scrollTo({
        top: targetScroll,
        behavior: 'smooth',
      });
    }

    setTimeout(() => {
      isClickScrolling.current = false;
    }, 700);
  }, []);

  const handleRowHover = useCallback((index) => {
    if (!isClickScrolling.current) {
      setActiveChapter(index);
    }
  }, []);

  return (
    <section
      id="overview"
      ref={sectionRef}
      className="relative w-full bg-white text-[#181F2F] selection:bg-[#873FFF] selection:text-white border-t border-neutral-100"
    >
      {/* Scroll track container: 260vh on desktop for fluid scroll progression */}
      <div className="relative w-full lg:h-[260vh]">
        {/* Sticky viewport stage: covers 100% of viewport height & width on desktop */}
        <div className="lg:sticky lg:top-0 lg:h-screen lg:max-h-screen w-full flex flex-col justify-between overflow-hidden px-6 sm:px-10 lg:px-12 xl:px-16 2xl:px-20 py-6 lg:py-8">
          <div className="w-full max-w-[1920px] mx-auto h-full flex flex-col lg:flex-row items-stretch justify-between gap-6 lg:gap-10 xl:gap-14 relative">
            {/* =================================================================
                LEFT COLUMN: 1:1 SCREENSHOT VISUAL COLUMN (~40% width)
               ================================================================= */}
            <div className="w-full lg:w-[41%] xl:w-[39%] 2xl:w-[37%] flex flex-col justify-between h-full select-none shrink-0 pr-2 lg:pr-6 xl:pr-8">
              {/* Top: Logo & Chapter Badge & Stacked Headline */}
              <div>
                {/* Amethyst Logo with subtle hover micro-scale */}
                <div className="flex items-center gap-3 group cursor-pointer">
                  <img
                    src="/logo.svg"
                    alt="Amethyst"
                    className="w-6 h-6 xl:w-7 xl:h-7 object-contain group-hover:rotate-12 transition-transform duration-300"
                  />
                  <span className="font-heading font-bold text-lg xl:text-xl text-[#181F2F] tracking-tight lowercase">
                    amethyst
                  </span>
                </div>

                {/* Chapter Counter Badge: e.g. 02 — 04 */}
                <div className="font-mono text-sm xl:text-base tracking-widest uppercase mt-6 xl:mt-8 mb-2 xl:mb-3 flex items-center gap-2 font-bold">
                  <span className="text-[#7C3AED] transition-colors duration-300">
                    0{activeChapter + 1}
                  </span>
                  <span className="text-neutral-400 font-semibold">— 04</span>
                </div>

                {/* Large Stacked Display Headline Matching Screenshot */}
                <h2 className="font-heading font-normal text-4xl sm:text-5xl lg:text-[3.6rem] xl:text-[4.4rem] 2xl:text-[5.2rem] leading-[1.0] tracking-[-0.035em] uppercase">
                  <span className="block text-neutral-400 font-medium">
                    ONE RUNTIME.
                  </span>
                  <span className="block text-[#111827] font-extrabold">
                    MANY
                  </span>
                  <span className="block text-[#7C3AED] font-extrabold">
                    CAPABILITIES.
                  </span>
                </h2>

                {/* Subtext */}
                <p className="font-body text-sm sm:text-base xl:text-lg 2xl:text-xl text-neutral-600 leading-relaxed max-w-md xl:max-w-lg mt-4 xl:mt-5 font-normal">
                  From files to tools, models to workflows — everything runs together, locally.
                </p>
              </div>

              {/* Center/Lower: Massive 3D Faceted Amethyst Crystal Cluster */}
              <div className="flex-1 w-full flex items-center justify-center my-auto py-1 xl:py-2">
                <OverviewCrystal
                  activeChapter={activeChapter}
                  className="w-full max-w-[420px] xl:max-w-[500px] 2xl:max-w-[580px]"
                />
              </div>

              {/* Bottom: Scroll to Explore Indicator with Continuous Soft Pulse */}
              <div className="pt-2">
                <div className="flex flex-col items-start gap-1 font-mono text-xs xl:text-sm tracking-widest uppercase text-neutral-400 font-semibold">
                  <span>SCROLL TO EXPLORE</span>
                  <motion.span
                    animate={{ y: [0, 5, 0] }}
                    transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
                    className="text-[#7C3AED] text-lg leading-none font-bold inline-block"
                  >
                    ↓
                  </motion.span>
                </div>
              </div>
            </div>

            {/* =================================================================
                RIGHT COLUMN: ALL 4 CHAPTER ROWS SPREAD EVENLY (~60% width)
               ================================================================= */}
            <div className="w-full lg:w-[59%] xl:w-[61%] 2xl:w-[63%] flex flex-col justify-between h-full pt-1 pb-1 relative pr-6 lg:pr-10 xl:pr-14">
              <div className="flex flex-col justify-between h-full gap-2 xl:gap-3 2xl:gap-4">
                {/* -----------------------------------------------------------
                    CHAPTER 01: LOCAL INTELLIGENCE
                   ----------------------------------------------------------- */}
                <div
                  id="chapter-01"
                  onClick={() => handleChapterClick(0)}
                  onMouseEnter={() => handleRowHover(0)}
                  className={`group w-full grid grid-cols-12 gap-3 lg:gap-4 xl:gap-6 items-center py-2.5 xl:py-3.5 px-3 xl:px-4 rounded-2xl transition-all duration-300 cursor-pointer ${
                    activeChapter === 0 ? 'opacity-100' : 'opacity-35 hover:opacity-85'
                  }`}
                >
                  {/* Number */}
                  <div className="col-span-2">
                    <span
                      className={`font-heading text-6xl sm:text-7xl lg:text-[5.5rem] xl:text-[6.8rem] 2xl:text-[8rem] tracking-tight transition-all duration-300 block leading-none ${
                        activeChapter === 0
                          ? 'text-[#7C3AED] font-normal scale-105'
                          : 'text-neutral-300 font-extralight group-hover:text-neutral-400'
                      }`}
                    >
                      01
                    </span>
                  </div>

                  {/* Middle Text */}
                  <div className="col-span-5 pr-2">
                    <span
                      className={`font-mono text-xs xl:text-sm uppercase tracking-wider font-bold block mb-1 transition-colors duration-200 ${
                        activeChapter === 0 ? 'text-[#7C3AED]' : 'text-neutral-400'
                      }`}
                    >
                      LOCAL INTELLIGENCE
                    </span>
                    <h3 className="font-heading font-bold text-xl sm:text-2xl xl:text-[1.85rem] 2xl:text-[2.2rem] text-[#181F2F] tracking-tight leading-snug">
                      Your data, your machine.
                    </h3>
                    <p className="font-body text-neutral-500 text-xs sm:text-sm xl:text-base 2xl:text-[17px] leading-relaxed mt-2 max-w-sm xl:max-w-md 2xl:max-w-lg">
                      Keep your files, notes and context private. Amethyst runs locally, giving you full control of your data and compute.
                    </p>
                    <a
                      href="#how-it-works"
                      onClick={(e) => e.stopPropagation()}
                      className="inline-flex items-center gap-1.5 text-xs sm:text-sm xl:text-base font-semibold text-[#181F2F] group-hover:text-[#7C3AED] transition-colors mt-2.5"
                    >
                      <span>Learn more</span>
                      <ArrowRight className="w-4 h-4 text-[#7C3AED] group-hover:translate-x-1 transition-transform duration-200" />
                    </a>
                  </div>

                  {/* Right Illustration: Layered Window with Live Radar & Floating Motion */}
                  <div className="col-span-5 relative flex items-center justify-center py-1">
                    <div className="w-full max-w-[320px] xl:max-w-[380px] 2xl:max-w-[420px] relative animate-soft-float">
                      {/* Background Offset Window Shadow Effect */}
                      <div className="absolute -top-2 -left-2 inset-0 rounded-2xl bg-neutral-100/80 border border-neutral-200/60 pointer-events-none" />

                      {/* Main Window */}
                      <div className="relative rounded-2xl bg-white border border-neutral-200/90 shadow-[0_16px_36px_-6px_rgba(0,0,0,0.08),0_4px_12px_rgba(0,0,0,0.02)] p-4 xl:p-5 text-sm font-body">
                        {/* Top Window Bar */}
                        <div className="flex items-center justify-between pb-2.5 xl:pb-3 mb-2.5 xl:mb-3 border-b border-neutral-100">
                          <span className="font-mono text-xs xl:text-sm text-neutral-400 font-bold">
                            &lt;/&gt;
                          </span>
                          <div className="flex items-center gap-2 px-2.5 py-1 rounded-md bg-emerald-50 border border-emerald-100 text-xs font-mono text-emerald-600 font-semibold">
                            <span className="relative flex h-2 w-2">
                              <span className="animate-ping absolute inline-flex h-full w-full rounded-[2px] bg-emerald-400 opacity-75" />
                              <span className="relative inline-flex rounded-[2px] h-2 w-2 bg-emerald-500" />
                            </span>
                            <span>Local</span>
                          </div>
                        </div>

                        {/* File Items */}
                        <div className="space-y-2 text-neutral-700 text-xs xl:text-sm font-medium">
                          <div className="flex items-center gap-3 p-1.5 rounded-lg hover:bg-purple-50/60 hover:translate-x-1 transition-all duration-200">
                            <Folder className="w-4 h-4 xl:w-5 xl:h-5 text-neutral-400 group-hover:text-purple-600" />
                            <span>Files</span>
                          </div>
                          <div className="flex items-center gap-3 p-1.5 rounded-lg hover:bg-purple-50/60 hover:translate-x-1 transition-all duration-200">
                            <FileText className="w-4 h-4 xl:w-5 xl:h-5 text-neutral-400 group-hover:text-purple-600" />
                            <span>Notes</span>
                          </div>
                          <div className="flex items-center gap-3 p-1.5 rounded-lg hover:bg-purple-50/60 hover:translate-x-1 transition-all duration-200">
                            <CheckSquare className="w-4 h-4 xl:w-5 xl:h-5 text-neutral-400 group-hover:text-purple-600" />
                            <span>Tasks</span>
                          </div>
                          <div className="flex items-center gap-3 p-1.5 rounded-lg hover:bg-purple-50/60 hover:translate-x-1 transition-all duration-200">
                            <Calendar className="w-4 h-4 xl:w-5 xl:h-5 text-neutral-400 group-hover:text-purple-600" />
                            <span>Calendar</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* -----------------------------------------------------------
                    CHAPTER 02: CONNECTED TOOLS
                   ----------------------------------------------------------- */}
                <div
                  id="chapter-02"
                  onClick={() => handleChapterClick(1)}
                  onMouseEnter={() => handleRowHover(1)}
                  className={`group w-full grid grid-cols-12 gap-3 lg:gap-4 xl:gap-6 items-center py-2.5 xl:py-3.5 px-3 xl:px-4 rounded-2xl transition-all duration-300 cursor-pointer ${
                    activeChapter === 1 ? 'opacity-100' : 'opacity-35 hover:opacity-85'
                  }`}
                >
                  {/* Number */}
                  <div className="col-span-2">
                    <span
                      className={`font-heading text-6xl sm:text-7xl lg:text-[5.5rem] xl:text-[6.8rem] 2xl:text-[8rem] tracking-tight transition-all duration-300 block leading-none ${
                        activeChapter === 1
                          ? 'text-[#7C3AED] font-normal scale-105'
                          : 'text-neutral-300 font-extralight group-hover:text-neutral-400'
                      }`}
                    >
                      02
                    </span>
                  </div>

                  {/* Middle Text */}
                  <div className="col-span-5 pr-2">
                    <span
                      className={`font-mono text-xs xl:text-sm uppercase tracking-wider font-bold block mb-1 transition-colors duration-200 ${
                        activeChapter === 1 ? 'text-[#7C3AED]' : 'text-neutral-400'
                      }`}
                    >
                      CONNECTED TOOLS
                    </span>
                    <h3 className="font-heading font-bold text-xl sm:text-2xl xl:text-[1.85rem] 2xl:text-[2.2rem] text-[#181F2F] tracking-tight leading-snug">
                      One runtime. Many capabilities.
                    </h3>
                    <p className="font-body text-neutral-500 text-xs sm:text-sm xl:text-base 2xl:text-[17px] leading-relaxed mt-2 max-w-sm xl:max-w-md 2xl:max-w-lg">
                      Models, tools, apps and your personal workflow — all working together in one place.
                    </p>
                    <a
                      href="#how-it-works"
                      onClick={(e) => e.stopPropagation()}
                      className="inline-flex items-center gap-1.5 text-xs sm:text-sm xl:text-base font-semibold text-[#181F2F] group-hover:text-[#7C3AED] transition-colors mt-2.5"
                    >
                      <span>Learn more</span>
                      <ArrowRight className="w-4 h-4 text-[#7C3AED] group-hover:translate-x-1 transition-transform duration-200" />
                    </a>
                  </div>

                  {/* Right Illustration: Radial Node Cluster with Animated Dataflow Dash */}
                  <div className="col-span-5 relative flex items-center justify-center py-1">
                    <div className="relative w-full max-w-[340px] xl:max-w-[420px] 2xl:max-w-[460px] h-48 xl:h-56 2xl:h-64 flex items-center justify-center">
                      {/* Animated SVG Connector Lines with live dataflow */}
                      <svg
                        className="absolute inset-0 w-full h-full pointer-events-none text-purple-300/80"
                        viewBox="0 0 256 180"
                        preserveAspectRatio="none"
                      >
                        <line x1="128" y1="90" x2="128" y2="20" stroke="currentColor" strokeWidth="1.6" strokeDasharray="4 4" className="animate-flow-dash" />
                        <line x1="128" y1="90" x2="208" y2="30" stroke="currentColor" strokeWidth="1.6" strokeDasharray="4 4" className="animate-flow-dash" />
                        <line x1="128" y1="90" x2="224" y2="90" stroke="currentColor" strokeWidth="1.6" strokeDasharray="4 4" className="animate-flow-dash" />
                        <line x1="128" y1="90" x2="208" y2="150" stroke="currentColor" strokeWidth="1.6" strokeDasharray="4 4" className="animate-flow-dash" />
                        <line x1="128" y1="90" x2="128" y2="160" stroke="currentColor" strokeWidth="1.6" strokeDasharray="4 4" className="animate-flow-dash" />
                        <line x1="128" y1="90" x2="48" y2="140" stroke="currentColor" strokeWidth="1.6" strokeDasharray="4 4" className="animate-flow-dash" />
                        <line x1="128" y1="90" x2="44" y2="40" stroke="currentColor" strokeWidth="1.6" strokeDasharray="4 4" className="animate-flow-dash" />
                      </svg>

                      {/* Center Amethyst Core Card with Breathing Glowing Halo */}
                      <div className="relative z-10 w-14 h-14 xl:w-16 xl:h-16 2xl:w-18 2xl:h-18 rounded-2xl bg-white border border-purple-100 flex items-center justify-center p-3 animate-pulse-glow cursor-pointer">
                        <img
                          src="/logo.svg"
                          alt="Amethyst Core"
                          className="w-full h-full object-contain filter drop-shadow-sm"
                        />
                      </div>

                      {/* Radial App 1: Top (GitHub) */}
                      <div
                        className="absolute top-1 left-1/2 -translate-x-1/2 w-9 h-9 xl:w-11 xl:h-11 rounded-xl bg-white shadow-md border border-neutral-100 flex items-center justify-center text-neutral-800 hover:scale-125 transition-transform duration-200"
                        style={{ animation: 'softFloat 4s ease-in-out infinite', animationDelay: '0s' }}
                      >
                        <GitHubIcon className="w-4 h-4 xl:w-5 xl:h-5" />
                      </div>

                      {/* Radial App 2: Top Right (Google Drive) */}
                      <div
                        className="absolute top-3 right-6 w-9 h-9 xl:w-11 xl:h-11 rounded-xl bg-white shadow-md border border-neutral-100 flex items-center justify-center hover:scale-125 transition-transform duration-200"
                        style={{ animation: 'softFloat 4s ease-in-out infinite', animationDelay: '0.4s' }}
                      >
                        <GoogleDriveIcon className="w-4 h-4 xl:w-5 xl:h-5" />
                      </div>

                      {/* Radial App 3: Right (Excel / Sheets) */}
                      <div
                        className="absolute top-1/2 right-0 -translate-y-1/2 w-9 h-9 xl:w-11 xl:h-11 rounded-xl bg-white shadow-md border border-neutral-100 flex items-center justify-center text-emerald-600 font-bold text-xs hover:scale-125 transition-transform duration-200"
                        style={{ animation: 'softFloat 4s ease-in-out infinite', animationDelay: '0.8s' }}
                      >
                        <span className="p-1 rounded bg-emerald-50 border border-emerald-200 text-[10px] xl:text-xs font-mono leading-none">
                          X
                        </span>
                      </div>

                      {/* Radial App 4: Bottom Right (Calendar) */}
                      <div
                        className="absolute bottom-3 right-7 w-9 h-9 xl:w-11 xl:h-11 rounded-xl bg-white shadow-md border border-neutral-100 flex items-center justify-center text-sky-600 font-bold text-xs hover:scale-125 transition-transform duration-200"
                        style={{ animation: 'softFloat 4s ease-in-out infinite', animationDelay: '1.2s' }}
                      >
                        <span className="p-1 rounded bg-sky-50 border border-sky-200 text-[10px] xl:text-xs font-mono leading-none">
                          31
                        </span>
                      </div>

                      {/* Radial App 5: Bottom (Gmail) */}
                      <div
                        className="absolute bottom-1 left-1/2 -translate-x-1/2 w-9 h-9 xl:w-11 xl:h-11 rounded-xl bg-white shadow-md border border-neutral-100 flex items-center justify-center hover:scale-125 transition-transform duration-200"
                        style={{ animation: 'softFloat 4s ease-in-out infinite', animationDelay: '1.6s' }}
                      >
                        <GmailIcon className="w-4 h-4 xl:w-5 xl:h-5" />
                      </div>

                      {/* Radial App 6: Left (Notion) */}
                      <div
                        className="absolute bottom-3 left-7 w-9 h-9 xl:w-11 xl:h-11 rounded-xl bg-white shadow-md border border-neutral-100 flex items-center justify-center text-neutral-900 hover:scale-125 transition-transform duration-200"
                        style={{ animation: 'softFloat 4s ease-in-out infinite', animationDelay: '2.0s' }}
                      >
                        <NotionIcon className="w-4 h-4 xl:w-5 xl:h-5" />
                      </div>

                      {/* Radial App 7: Top Left (ChatGPT) */}
                      <div
                        className="absolute top-3 left-6 w-9 h-9 xl:w-11 xl:h-11 rounded-xl bg-white shadow-md border border-neutral-100 flex items-center justify-center text-emerald-700 hover:scale-125 transition-transform duration-200"
                        style={{ animation: 'softFloat 4s ease-in-out infinite', animationDelay: '2.4s' }}
                      >
                        <OpenAIIcon className="w-4 h-4 xl:w-5 xl:h-5" />
                      </div>
                    </div>
                  </div>
                </div>

                {/* -----------------------------------------------------------
                    CHAPTER 03: AUTONOMOUS WORKFLOWS
                   ----------------------------------------------------------- */}
                <div
                  id="chapter-03"
                  onClick={() => handleChapterClick(2)}
                  onMouseEnter={() => handleRowHover(2)}
                  className={`group w-full grid grid-cols-12 gap-3 lg:gap-4 xl:gap-6 items-center py-2.5 xl:py-3.5 px-3 xl:px-4 rounded-2xl transition-all duration-300 cursor-pointer ${
                    activeChapter === 2 ? 'opacity-100' : 'opacity-35 hover:opacity-85'
                  }`}
                >
                  {/* Number */}
                  <div className="col-span-2">
                    <span
                      className={`font-heading text-6xl sm:text-7xl lg:text-[5.5rem] xl:text-[6.8rem] 2xl:text-[8rem] tracking-tight transition-all duration-300 block leading-none ${
                        activeChapter === 2
                          ? 'text-[#7C3AED] font-normal scale-105'
                          : 'text-neutral-300 font-extralight group-hover:text-neutral-400'
                      }`}
                    >
                      03
                    </span>
                  </div>

                  {/* Middle Text */}
                  <div className="col-span-5 pr-2">
                    <span
                      className={`font-mono text-xs xl:text-sm uppercase tracking-wider font-bold block mb-1 transition-colors duration-200 ${
                        activeChapter === 2 ? 'text-[#7C3AED]' : 'text-neutral-400'
                      }`}
                    >
                      AUTONOMOUS WORKFLOWS
                    </span>
                    <h3 className="font-heading font-bold text-xl sm:text-2xl xl:text-[1.85rem] 2xl:text-[2.2rem] text-[#181F2F] tracking-tight leading-snug">
                      Intelligence that acts.
                    </h3>
                    <p className="font-body text-neutral-500 text-xs sm:text-sm xl:text-base 2xl:text-[17px] leading-relaxed mt-2 max-w-sm xl:max-w-md 2xl:max-w-lg">
                      Give Amethyst a goal, and it handles the rest — searches, plans, executes and keeps you updated.
                    </p>
                    <a
                      href="#how-it-works"
                      onClick={(e) => e.stopPropagation()}
                      className="inline-flex items-center gap-1.5 text-xs sm:text-sm xl:text-base font-semibold text-[#181F2F] group-hover:text-[#7C3AED] transition-colors mt-2.5"
                    >
                      <span>Learn more</span>
                      <ArrowRight className="w-4 h-4 text-[#7C3AED] group-hover:translate-x-1 transition-transform duration-200" />
                    </a>
                  </div>

                  {/* Right Illustration: Sparkle + Checklist + Output Doc */}
                  <div className="col-span-5 relative flex items-center justify-center py-1">
                    <div className="flex items-center gap-3.5 xl:gap-5 relative">
                      {/* Floating Sparkle Card with Rotating Shimmer */}
                      <motion.div
                        animate={{ rotate: [0, 10, -10, 0], scale: [1, 1.08, 1] }}
                        transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
                        className="absolute -top-4 -left-4 w-9 h-9 xl:w-10 xl:h-10 rounded-xl bg-purple-100/90 border border-purple-200 flex items-center justify-center text-[#7C3AED] shadow-sm z-10"
                      >
                        <Sparkles className="w-4 h-4 xl:w-5 xl:h-5 fill-current" />
                      </motion.div>

                      {/* Step Card */}
                      <div className="rounded-2xl bg-white border border-neutral-100 shadow-[0_16px_36px_-6px_rgba(0,0,0,0.08),0_3px_10px_rgba(0,0,0,0.02)] p-3.5 xl:p-4 space-y-2 text-xs xl:text-sm">
                        {['Search the web', 'Read & analyse', 'Create summary', 'Update task'].map((step, sIdx) => (
                          <div key={step} className="flex items-center gap-2.5 text-neutral-700">
                            <div className="w-4 h-4 xl:w-5 xl:h-5 rounded-full bg-purple-100 text-[#7C3AED] flex items-center justify-center shrink-0">
                              <Check className="w-2.5 h-2.5 xl:w-3 xl:h-3 stroke-[3]" />
                            </div>
                            <span className="font-medium text-xs xl:text-sm">{step}</span>
                          </div>
                        ))}
                      </div>

                      {/* Gliding Animated Arrow */}
                      <motion.div
                        animate={{ x: [0, 5, 0] }}
                        transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
                        className="text-neutral-300 group-hover:text-purple-500 transition-colors"
                      >
                        <ArrowRight className="w-5 h-5" />
                      </motion.div>

                      {/* Output Document Card */}
                      <div className="w-20 xl:w-24 2xl:w-28 h-24 xl:h-28 2xl:h-32 rounded-xl bg-white border border-neutral-100 shadow-md p-3 flex flex-col justify-between group-hover:scale-105 transition-transform duration-300">
                        <div className="space-y-2">
                          <div className="w-9 xl:w-11 h-2 rounded-full bg-purple-400" />
                          <div className="w-14 xl:w-18 h-1.5 rounded-full bg-neutral-200" />
                          <div className="w-12 xl:w-15 h-1.5 rounded-full bg-neutral-200" />
                          <div className="w-15 xl:w-19 h-1.5 rounded-full bg-neutral-200" />
                        </div>
                        <div className="w-10 xl:w-12 h-2 rounded-full bg-purple-200" />
                      </div>
                    </div>
                  </div>
                </div>

                {/* -----------------------------------------------------------
                    CHAPTER 04: YOUR ENVIRONMENT
                   ----------------------------------------------------------- */}
                <div
                  id="chapter-04"
                  onClick={() => handleChapterClick(3)}
                  onMouseEnter={() => handleRowHover(3)}
                  className={`group w-full grid grid-cols-12 gap-3 lg:gap-4 xl:gap-6 items-center py-2.5 xl:py-3.5 px-3 xl:px-4 rounded-2xl transition-all duration-300 cursor-pointer ${
                    activeChapter === 3 ? 'opacity-100' : 'opacity-35 hover:opacity-85'
                  }`}
                >
                  {/* Number */}
                  <div className="col-span-2">
                    <span
                      className={`font-heading text-6xl sm:text-7xl lg:text-[5.5rem] xl:text-[6.8rem] 2xl:text-[8rem] tracking-tight transition-all duration-300 block leading-none ${
                        activeChapter === 3
                          ? 'text-[#7C3AED] font-normal scale-105'
                          : 'text-neutral-300 font-extralight group-hover:text-neutral-400'
                      }`}
                    >
                      04
                    </span>
                  </div>

                  {/* Middle Text */}
                  <div className="col-span-5 pr-2">
                    <span
                      className={`font-mono text-xs xl:text-sm uppercase tracking-wider font-bold block mb-1 transition-colors duration-200 ${
                        activeChapter === 3 ? 'text-[#7C3AED]' : 'text-neutral-400'
                      }`}
                    >
                      YOUR ENVIRONMENT
                    </span>
                    <h3 className="font-heading font-bold text-xl sm:text-2xl xl:text-[1.85rem] 2xl:text-[2.2rem] text-[#181F2F] tracking-tight leading-snug">
                      Your workflow. Connected.
                    </h3>
                    <p className="font-body text-neutral-500 text-xs sm:text-sm xl:text-base 2xl:text-[17px] leading-relaxed mt-2 max-w-sm xl:max-w-md 2xl:max-w-lg">
                      Sync your calendar, email, tasks and devices. Everything you need, right where you work.
                    </p>
                    <a
                      href="#how-it-works"
                      onClick={(e) => e.stopPropagation()}
                      className="inline-flex items-center gap-1.5 text-xs sm:text-sm xl:text-base font-semibold text-[#181F2F] group-hover:text-[#7C3AED] transition-colors mt-2.5"
                    >
                      <span>Learn more</span>
                      <ArrowRight className="w-4 h-4 text-[#7C3AED] group-hover:translate-x-1 transition-transform duration-200" />
                    </a>
                  </div>

                  {/* Right Illustration: Phone + Laptop + Synced Floating Badges */}
                  <div className="col-span-5 relative flex items-center justify-center py-1">
                    <div className="flex items-center gap-3 xl:gap-4 relative animate-soft-float">
                      {/* Smartphone Mockup */}
                      <div className="w-12 xl:w-14 2xl:w-16 h-24 xl:h-28 2xl:h-32 rounded-2xl bg-white border-2 border-neutral-200 shadow-md p-1.5 flex flex-col justify-between hover:scale-105 transition-transform duration-200">
                        <div className="w-3.5 h-0.5 rounded-full bg-neutral-300 mx-auto" />
                        <div className="w-4 h-4 rounded-full bg-purple-50 mx-auto flex items-center justify-center">
                          <span className="w-2 h-2 rounded-full bg-[#7C3AED] animate-pulse" />
                        </div>
                        <div className="w-4 h-0.5 rounded-full bg-neutral-200 mx-auto" />
                      </div>

                      {/* Laptop Mockup */}
                      <div className="flex flex-col items-center">
                        <div className="w-38 xl:w-46 2xl:w-54 h-22 xl:h-26 2xl:h-30 rounded-t-2xl bg-white border-2 border-neutral-200 shadow-lg flex items-center justify-center p-2 group-hover:border-purple-200 transition-colors">
                          <img
                            src="/logo.svg"
                            alt="Amethyst Laptop"
                            className="w-8 h-8 xl:w-10 xl:h-10 object-contain drop-shadow-sm animate-pulse"
                          />
                        </div>
                        <div className="w-46 xl:w-56 2xl:w-64 h-2 rounded-b-md bg-neutral-200 border-t border-neutral-300 shadow-xs" />
                      </div>

                      {/* Dotted Connector + Synced Vertical Pill Icons with Live Indicator */}
                      <div className="flex flex-col items-center gap-2 pl-2 border-l-2 border-dashed border-purple-200 animate-flow-dash">
                        <div className="w-7 h-7 xl:w-8 xl:h-8 rounded-lg bg-white shadow-xs border border-neutral-100 flex items-center justify-center text-purple-600 hover:scale-110 transition-transform">
                          <Calendar className="w-3.5 h-3.5 xl:w-4 xl:h-4" />
                        </div>
                        <div className="w-7 h-7 xl:w-8 xl:h-8 rounded-lg bg-white shadow-xs border border-neutral-100 flex items-center justify-center text-purple-600 hover:scale-110 transition-transform">
                          <Mail className="w-3.5 h-3.5 xl:w-4 xl:h-4" />
                        </div>
                        <div className="w-7 h-7 xl:w-8 xl:h-8 rounded-lg bg-white shadow-xs border border-neutral-100 flex items-center justify-center text-purple-600 hover:scale-110 transition-transform">
                          <CheckSquare className="w-3.5 h-3.5 xl:w-4 xl:h-4" />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* ===============================================================
                  FAR RIGHT RAIL: 01, 02 (with animated purple bar), 03, 04
                 =============================================================== */}
              <div className="hidden lg:flex absolute right-0 xl:right-2 top-1/2 -translate-y-1/2 flex-col items-center gap-4 z-20 font-mono text-xs xl:text-sm text-neutral-400 select-none">
                {CHAPTERS.map((ch, idx) => {
                  const isActive = activeChapter === idx;

                  return (
                    <button
                      key={ch.id}
                      type="button"
                      onClick={() => handleChapterClick(idx)}
                      className="flex items-center gap-2.5 group cursor-pointer"
                      aria-label={`Jump to chapter ${ch.number}`}
                    >
                      <span
                        className={`transition-colors duration-200 font-mono text-xs xl:text-sm ${
                          isActive
                            ? 'text-[#7C3AED] font-bold scale-110'
                            : 'group-hover:text-neutral-700'
                        }`}
                      >
                        {ch.number}
                      </span>

                      {/* Smooth Animated Indicator Bar */}
                      <div className="w-1 h-7 flex items-center justify-center">
                        {isActive ? (
                          <motion.div
                            layoutId="overview-rail-indicator"
                            className="w-[2.5px] h-6 bg-[#7C3AED] rounded-[2px] shadow-[0_0_8px_rgba(124,58,237,0.4)]"
                            transition={{ type: 'spring', stiffness: 450, damping: 32 }}
                          />
                        ) : (
                          <div className="w-[1.5px] h-2 bg-neutral-200 rounded-[2px] group-hover:bg-neutral-300 transition-colors" />
                        )}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
