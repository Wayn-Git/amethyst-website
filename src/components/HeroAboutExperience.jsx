import { useState, useEffect, useRef } from 'react';
import {
  motion,
  AnimatePresence,
  useScroll,
  useTransform,
  useMotionValueEvent,
} from 'motion/react';
import { ArrowRight, ArrowUpRight, RotateCcw } from 'lucide-react';
import SkyGradient from './SkyGradient';
import {
  KnowledgeStage,
  AutomationStage,
  IntegrationsStage,
  ProvidersStage,
  aboutTabs,
} from './AboutSection';
import TextAnimate from './ui/TextAnimate';
import OrganicButton from './ui/OrganicButton';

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

// Easing tokens from transitions.dev
const EASE_SMOOTH_OUT = [0.22, 1, 0.36, 1];

export default function HeroAboutExperience({
  onExploreClick,
  onBootComplete,
}) {
  const containerRef = useRef(null);
  const isClickingTab = useRef(false);

  // 1. Initial Hero Boot / Opening Animation States
  const urlParam =
    typeof window !== 'undefined'
      ? new URLSearchParams(window.location.search).get('state')
      : null;
  const isDirectOpen = urlParam === 'open' || urlParam === '3';
  const isDirectPill = urlParam === 'pill' || urlParam === '1';

  const initialPhase = isDirectOpen ? 'open' : isDirectPill ? 'pill' : 'blank';
  const [phase, setPhase] = useState(initialPhase);
  const [showContent, setShowContent] = useState(isDirectOpen);
  const [replayKey, setReplayKey] = useState(0);

  const onBootCompleteRef = useRef(onBootComplete);
  useEffect(() => {
    onBootCompleteRef.current = onBootComplete;
  }, [onBootComplete]);

  // 2. Responsive detection
  const [isDesktop, setIsDesktop] = useState(() => {
    if (typeof window !== 'undefined') return window.innerWidth >= 1024;
    return true;
  });
  const [activeTab, setActiveTab] = useState(0);

  useEffect(() => {
    const checkDesktop = () => {
      setIsDesktop(window.innerWidth >= 1024);
    };
    checkDesktop();
    window.addEventListener('resize', checkDesktop);
    return () => window.removeEventListener('resize', checkDesktop);
  }, []);

  // 3. Phased Hero boot-up sequence on initial mount and on replay
  useEffect(() => {
    if (isDirectOpen) {
      onBootCompleteRef.current?.();
      return;
    }
    if (isDirectPill) return;

    const pillTimer = setTimeout(() => {
      setPhase('pill');
    }, 400);

    const openTimer = setTimeout(() => {
      setPhase('open');
    }, 1050);

    const contentTimer = setTimeout(() => {
      setShowContent(true);
      onBootCompleteRef.current?.();
    }, 2200);

    return () => {
      clearTimeout(pillTimer);
      clearTimeout(openTimer);
      clearTimeout(contentTimer);
    };
  }, [replayKey, isDirectOpen, isDirectPill]);

  // 4. Framer Motion useScroll on unified runway
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end'],
  });

  // 5. Reactive Tab Switcher via Motion Value Event
  useMotionValueEvent(scrollYProgress, 'change', (latest) => {
    if (isClickingTab.current || !isDesktop) return;

    // Progress 0.16 -> 0.80 maps to 4 tabs
    if (latest < 0.16) {
      setActiveTab(0);
    } else if (latest < 0.32) {
      setActiveTab(0); // Knowledge Base
    } else if (latest < 0.48) {
      setActiveTab(1); // Integrations
    } else if (latest < 0.64) {
      setActiveTab(2); // Intelligence
    } else {
      setActiveTab(3); // Automation
    }
  });

  // Handle Tab Click (smoothly scroll to designated runway position)
  const handleTabClick = (index) => {
    setActiveTab(index);
    if (!isDesktop || !containerRef.current) return;

    isClickingTab.current = true;
    const containerTop = containerRef.current.offsetTop;
    const containerHeight = containerRef.current.offsetHeight;
    const scrollableRunway = containerHeight - window.innerHeight;

    const targets = [0.24, 0.40, 0.56, 0.72];
    const scrollTarget = containerTop + targets[index] * scrollableRunway;

    window.scrollTo({
      top: scrollTarget,
      behavior: 'smooth',
    });

    setTimeout(() => {
      isClickingTab.current = false;
    }, 650);
  };

  // Touch Swipe for Mobile
  const handleMobileDragEnd = (_, info) => {
    const swipeThreshold = 40;
    if (info.offset.x < -swipeThreshold) {
      setActiveTab((prev) => Math.min(aboutTabs.length - 1, prev + 1));
    } else if (info.offset.x > swipeThreshold) {
      setActiveTab((prev) => Math.max(0, prev - 1));
    }
  };

  // =========================================================================
  // HARDWARE-ACCELERATED MOTION TRANSFORMS (motion.dev)
  // =========================================================================

  // Stage 1: Shrink from 100% full screen down to top halved banner
  const shrinkProgress = useTransform(scrollYProgress, [0, 0.16], [0, 1]);
  const heroCardHeight = useTransform(
    shrinkProgress,
    (s) => `calc(100vh - 24px - ${s * 0.62} * (100vh - 24px))`
  );
  const bottomCardsHeight = 'calc(100vh - 38vh - 36px)';

  // Subtext and CTA fade out in initial scroll
  const heroBottomOpacity = useTransform(shrinkProgress, [0, 0.35], [1, 0]);
  const heroBottomY = useTransform(shrinkProgress, [0, 0.35], ['0px', '20px']);

  // Stage 2: Bottom cards slide in from below (translateY 115% -> 0%)
  const bottomCardsY = useTransform(shrinkProgress, (s) => `${(1 - s) * 115}%`);
  const bottomCardsOpacity = useTransform(shrinkProgress, [0.08, 0.95], [0, 1]);

  // Stage 3: Creative Exit animation (scrollYProgress 0.80 -> 0.98)
  const exitProgress = useTransform(scrollYProgress, [0.80, 0.98], [0, 1]);

  // 1. Halved Hero Frame 3D Exit
  const heroExitY = useTransform(exitProgress, (e) => `-${e * 135}%`);
  const heroExitScale = useTransform(exitProgress, (e) => 1 - e * 0.08);
  const heroExitRotateX = useTransform(exitProgress, (e) => `${e * 6}deg`);
  const heroExitRadius = useTransform(exitProgress, (e) => `${20 + e * 20}px`);
  const heroExitBlur = useTransform(exitProgress, (e) => `blur(${e * 10}px)`);
  const heroExitOpacity = useTransform(exitProgress, [0, 0.85, 1], [1, 0.5, 0]);

  // Split Typography Dissolution for Hero Headline
  const line1X = useTransform(exitProgress, (e) => `-${e * 48}px`);
  const line1Y = useTransform(exitProgress, (e) => `-${e * 60}px`);
  const line1Spacing = useTransform(exitProgress, (e) => `${e * 0.12}em`);
  const line1Blur = useTransform(exitProgress, (e) => `blur(${e * 16}px)`);
  const line1Opacity = useTransform(exitProgress, [0, 0.75], [1, 0]);

  const line2X = useTransform(exitProgress, (e) => `${e * 48}px`);
  const line2Y = useTransform(exitProgress, (e) => `-${e * 45}px`);
  const line2Spacing = useTransform(exitProgress, (e) => `${e * 0.15}em`);
  const line2Blur = useTransform(exitProgress, (e) => `blur(${e * 18}px)`);
  const line2Opacity = useTransform(exitProgress, [0, 0.75], [1, 0]);

  // 2. About Dual Cards 3D Spatial Exit ("both the cards and stuff")
  // Left card: 3D spatial parting to the left
  const leftCardX = useTransform(exitProgress, (e) => `-${e * 65}px`);
  const leftCardY = useTransform(exitProgress, (e) => `-${e * 80}px`);
  const leftCardScale = useTransform(exitProgress, (e) => 1 - e * 0.1);
  const leftCardRotateY = useTransform(exitProgress, (e) => `-${e * 5}deg`);
  const leftCardRotateZ = useTransform(exitProgress, (e) => `-${e * 1.5}deg`);
  const leftCardOpacity = useTransform(exitProgress, [0, 0.85], [1, 0]);
  const leftCardBlur = useTransform(exitProgress, (e) => `blur(${e * 12}px)`);

  // Right card: 3D spatial parting to the right
  const rightCardX = useTransform(exitProgress, (e) => `${e * 65}px`);
  const rightCardY = useTransform(exitProgress, (e) => `-${e * 80}px`);
  const rightCardScale = useTransform(exitProgress, (e) => 1 - e * 0.1);
  const rightCardRotateY = useTransform(exitProgress, (e) => `${e * 5}deg`);
  const rightCardRotateZ = useTransform(exitProgress, (e) => `${e * 1.5}deg`);
  const rightCardOpacity = useTransform(exitProgress, [0, 0.85], [1, 0]);
  const rightCardBlur = useTransform(exitProgress, (e) => `blur(${e * 12}px)`);

  // Floating stage stuff inside right card: lifts forward towards viewer (3D pop parallax)
  const stageStuffY = useTransform(exitProgress, (e) => `-${e * 55}px`);
  const stageStuffScale = useTransform(exitProgress, (e) => 1 + e * 0.16);
  const stageStuffOpacity = useTransform(exitProgress, [0, 0.7], [1, 0]);
  const rockImageScale = useTransform(exitProgress, (e) => 1 + e * 0.08);

  return (
    <section
      id="about"
      ref={containerRef}
      className={`relative w-full bg-[#F7F7F5] ${
        isDesktop ? 'h-[450vh]' : 'flex flex-col'
      }`}
    >
      {/* ===================================================================
          DESKTOP VIEWPORT: PINNED STAGE (>= 1024px)
          Firmly pinned to viewport top: 0 with sticky top-0
         =================================================================== */}
      {isDesktop ? (
        <div className="sticky top-0 h-screen w-full p-2 sm:p-2.5 md:p-3 relative overflow-hidden select-none [perspective:1400px]">
          {/* ==============================================================
              TOP CARD: HERO SECTION -> HALVED HERO BANNER
              Starts 100% full screen (calc(100vh - 24px)), shrinks on scroll
             ============================================================== */}
          <motion.div
            style={{
              height: heroCardHeight,
              y: heroExitY,
              scale: heroExitScale,
              rotateX: heroExitRotateX,
              borderRadius: heroExitRadius,
              filter: heroExitBlur,
              opacity: heroExitOpacity,
            }}
            className="w-full overflow-hidden relative border border-black/[0.08] shadow-[0_12px_36px_-10px_rgba(0,0,0,0.08)] will-change-[height,transform]"
          >
            {/* Subtle Replay Trigger in top-right corner of Hero card */}
            <button
              type="button"
              onClick={() => {
                if (urlParam) {
                  window.history.replaceState({}, '', window.location.pathname);
                }
                setPhase('blank');
                setShowContent(false);
                setReplayKey((k) => k + 1);
              }}
              title="Replay boot up animation"
              className="absolute top-4 right-4 z-40 w-7 h-7 rounded-full bg-black/20 hover:bg-black/40 backdrop-blur-md border border-white/20 text-white flex items-center justify-center transition-all active:scale-95 cursor-pointer shadow-md"
            >
              <RotateCcw className="w-3.5 h-3.5" />
            </button>

            {/* Animated Canvas with hardware-accelerated clipPath blooming */}
            <motion.div
              key={replayKey}
              initial={
                isDirectOpen
                  ? false
                  : {
                      clipPath:
                        'inset(calc(50% - 44px) calc(50% - 95px) calc(50% - 44px) calc(50% - 95px) round 200px)',
                      opacity: 0,
                    }
              }
              animate={
                phase === 'blank'
                  ? {
                      clipPath:
                        'inset(calc(50% - 44px) calc(50% - 95px) calc(50% - 44px) calc(50% - 95px) round 200px)',
                      opacity: 0,
                    }
                  : phase === 'pill'
                    ? {
                        clipPath:
                          'inset(calc(50% - 44px) calc(50% - 95px) calc(50% - 44px) calc(50% - 95px) round 200px)',
                        opacity: 1,
                      }
                    : {
                        clipPath:
                          'inset(calc(0% + 0px) calc(0% + 0px) calc(0% + 0px) calc(0% + 0px) round 20px)',
                        opacity: 1,
                      }
              }
              transition={
                isDirectOpen
                  ? { duration: 0 }
                  : phase === 'pill'
                    ? { opacity: { duration: 0.45, ease: 'easeOut' } }
                    : phase === 'open'
                      ? { clipPath: { duration: 2.0, ease: [0.85, 0, 0.15, 1] } }
                      : { duration: 0 }
              }
              className="relative w-full h-full overflow-hidden"
            >
              {/* Live WebGL Shader Background */}
              <div className="absolute inset-0 pointer-events-none">
                <SkyGradient speed={phase === 'open' ? 90 : 120} />
              </div>

              {/* Cinematic Vignette */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-black/25 pointer-events-none" />
            </motion.div>

            {/* Hero & Halved Banner Content */}
            <AnimatePresence>
              {showContent && phase === 'open' && (
                <motion.div
                  initial={isDirectOpen ? false : { opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.65, ease: EASE_SMOOTH_OUT }}
                  className="absolute inset-0 z-20 w-full h-full p-6 sm:p-8 md:p-12 flex flex-col justify-between pointer-events-auto"
                >
                  {/* Main Editorial Headline with Staggered Character TextAnimate & Split 3D Exit */}
                  <div className="my-auto text-center mx-auto will-change-transform max-w-5xl pt-4 sm:pt-8">
                    <h1 className="font-heading font-normal text-4xl sm:text-6xl md:text-7xl lg:text-[5.2rem] leading-[1.04] text-white drop-shadow-md tracking-[-0.035em] flex flex-col items-center">
                      <motion.span
                        style={{
                          x: line1X,
                          y: line1Y,
                          letterSpacing: line1Spacing,
                          filter: line1Blur,
                          opacity: line1Opacity,
                        }}
                        className="inline-block"
                      >
                        <TextAnimate
                          text="One mind for your"
                          type="calmInUp"
                          delay={0}
                          splitBy="characters"
                          as="span"
                          className="font-heading font-normal text-4xl sm:text-6xl md:text-7xl lg:text-[5.2rem] leading-[1.04] text-white drop-shadow-md tracking-[-0.035em]"
                        />
                      </motion.span>
                      <motion.span
                        style={{
                          x: line2X,
                          y: line2Y,
                          letterSpacing: line2Spacing,
                          filter: line2Blur,
                          opacity: line2Opacity,
                        }}
                        className="font-light opacity-95 inline-block will-change-transform mt-0.5 sm:mt-1.5"
                      >
                        <TextAnimate
                          text="digital life."
                          type="calmInUp"
                          delay={0.25}
                          splitBy="characters"
                          as="span"
                          className="font-heading font-light opacity-95 text-4xl sm:text-6xl md:text-7xl lg:text-[5.2rem] leading-[1.04] text-white drop-shadow-md tracking-[-0.035em]"
                        />
                      </motion.span>
                    </h1>
                  </div>

                  {/* Bottom Row in Full Hero: Subtext on Left + Cult UI OrganicButton on Right */}
                  <motion.div
                    style={{
                      opacity: heroBottomOpacity,
                      y: heroBottomY,
                    }}
                    className="w-full flex flex-col md:flex-row items-start md:items-end justify-between gap-4 sm:gap-6 pt-2 pointer-events-auto"
                  >
                    {/* Left: Editorial Subtext */}
                    <div className="max-w-md">
                      <TextAnimate
                        text="Multimodal intelligence datasets and AI-driven local runtime for personal operating systems."
                        type="shiftInUp"
                        delay={0.55}
                        splitBy="words"
                        as="p"
                        className="font-body text-white/90 text-xs sm:text-[15px] leading-relaxed tracking-normal font-normal drop-shadow"
                      />
                    </div>

                    {/* Right: Cult UI OrganicButton themed to Amethyst SVG icon + Explore Arrow */}
                    <div className="self-end md:self-auto flex items-center gap-3">
                      <OrganicButton
                        href="https://github.com/Wayn-Git/Amethyst"
                        label="Explore on GitHub"
                        variantColor="amethyst"
                        size={isDesktop ? "md" : "sm"}
                        icon={
                          <GitHubIcon className="w-4 h-4 text-white group-hover/organic:rotate-12 transition-transform duration-200" />
                        }
                      />
                      <button
                        type="button"
                        onClick={onExploreClick}
                        className="w-11 h-11 rounded-full bg-[#D5F278] hover:bg-[#c8e962] text-[#181F2F] flex items-center justify-center cursor-pointer shadow-md active:scale-95 transition-all group"
                        title="Scroll to explore features"
                      >
                        <ArrowUpRight className="w-5 h-5 stroke-[2.4] group-hover:rotate-45 transition-transform duration-200" />
                      </button>
                    </div>
                  </motion.div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>

          {/* ==============================================================
              BOTTOM CARDS: ABOUT DUAL SHOWCASE (TABS + 3D ROCK STAGE)
              Positioned below, glides up and docks directly underneath halved hero!
             ============================================================== */}
          <motion.div
            style={{
              height: bottomCardsHeight,
              y: bottomCardsY,
              opacity: bottomCardsOpacity,
            }}
            className="absolute inset-x-2 sm:inset-x-2.5 md:inset-x-3 bottom-2 sm:bottom-2.5 md:bottom-3 max-w-[1680px] mx-auto will-change-transform [perspective:1200px]"
          >
            {/* Desktop: 12-Column Split (Left Narrative + Right 3D Stage) */}
            <div className="grid grid-cols-12 gap-3.5 h-full">
              {/* Left Card: Tabs & Editorial Narrative (3D Exit Tilt & Parting) */}
              <motion.div
                style={{
                  x: leftCardX,
                  y: leftCardY,
                  scale: leftCardScale,
                  rotateY: leftCardRotateY,
                  rotateZ: leftCardRotateZ,
                  opacity: leftCardOpacity,
                  filter: leftCardBlur,
                }}
                className="col-span-6 bg-white rounded-[20px] border border-black/[0.08] shadow-[0_12px_36px_-10px_rgba(0,0,0,0.06)] p-6 md:p-8 flex flex-col justify-between overflow-hidden will-change-transform"
              >
                <div>
                  {/* 4 Tabs Bar */}
                  <div className="grid grid-cols-4 gap-2 border-b border-black/[0.06] pb-2.5">
                    {aboutTabs.map((tab, idx) => {
                      const isActive = activeTab === idx;
                      return (
                        <button
                          key={tab.id}
                          type="button"
                          onClick={() => handleTabClick(idx)}
                          className="group relative text-left py-1.5 px-1 focus:outline-none cursor-pointer transition-colors"
                        >
                          <div className="flex flex-col">
                            <span
                              className={`font-heading text-xs sm:text-sm tracking-tight transition-colors ${
                                isActive
                                  ? 'font-semibold text-[#181F2F]'
                                  : 'font-normal text-neutral-400 group-hover:text-neutral-700'
                              }`}
                            >
                              {tab.title}
                            </span>
                            <span className="font-body text-[10px] sm:text-[11px] text-neutral-400 font-normal truncate mt-0.5">
                              {tab.subtitle}
                            </span>
                          </div>

                          {/* Active Sliding Indicator */}
                          {isActive && (
                            <motion.div
                              layoutId="active-about-tab-indicator"
                              transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                              className="absolute -bottom-[11px] left-0 right-0 h-[2.5px] bg-[#607254] rounded-full"
                            />
                          )}
                        </button>
                      );
                    })}
                  </div>

                  {/* Editorial Headline & Narrative Copy */}
                  <div className="mt-8 md:mt-12 min-h-[140px]">
                    <AnimatePresence mode="wait" initial={false}>
                      <motion.div
                        key={aboutTabs[activeTab].id}
                        initial={{ opacity: 0, y: 10, filter: 'blur(2px)' }}
                        animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                        exit={{ opacity: 0, y: -8, filter: 'blur(2px)' }}
                        transition={{ duration: 0.25, ease: EASE_SMOOTH_OUT }}
                      >
                        <h2 className="font-heading font-medium text-3xl sm:text-4xl md:text-[42px] text-[#181F2F] tracking-tight leading-[1.08]">
                          {aboutTabs[activeTab].heading}
                        </h2>
                        <p className="font-body text-xs sm:text-[15px] text-[#181F2F]/80 leading-relaxed max-w-lg mt-3 sm:mt-4">
                          {aboutTabs[activeTab].description}
                        </p>
                      </motion.div>
                    </AnimatePresence>
                  </div>
                </div>

                {/* Bottom CTA Button */}
                <div className="pt-4">
                  <AnimatePresence mode="wait" initial={false}>
                    <motion.div
                      key={aboutTabs[activeTab].cta}
                      initial={{ opacity: 0, scale: 0.98 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.98 }}
                      transition={{ duration: 0.2, ease: EASE_SMOOTH_OUT }}
                    >
                      <OrganicButton
                        href="https://github.com/Wayn-Git/Amethyst"
                        label={aboutTabs[activeTab].cta}
                        variantColor="amethyst"
                        size="sm"
                        icon={
                          <ArrowRight className="organic-icon stroke-[2] transition-transform duration-200 group-hover/organic:translate-x-1" />
                        }
                      />
                    </motion.div>
                  </AnimatePresence>
                </div>
              </motion.div>

              {/* Right Card: 3D Nature Rock Stage & Floating Cards */}
              <motion.div
                style={{
                  x: rightCardX,
                  y: rightCardY,
                  scale: rightCardScale,
                  rotateY: rightCardRotateY,
                  rotateZ: rightCardRotateZ,
                  opacity: rightCardOpacity,
                  filter: rightCardBlur,
                }}
                className="col-span-6 rounded-[20px] overflow-hidden relative h-full border border-black/[0.08] shadow-[0_12px_36px_-10px_rgba(0,0,0,0.06)] flex items-center justify-center p-5 md:p-6 will-change-transform"
              >
                <motion.img
                  style={{ scale: rockImageScale }}
                  src="/about-rock-meadow.jpg"
                  alt="Nature Rock Meadow Stage"
                  className="absolute inset-0 w-full h-full object-cover object-[center_65%] pointer-events-none select-none will-change-transform"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/15 via-transparent to-black/5 pointer-events-none" />

                {/* Floating Stage Stuff */}
                <motion.div
                  style={{
                    y: stageStuffY,
                    scale: stageStuffScale,
                    opacity: stageStuffOpacity,
                  }}
                  className="relative z-10 w-full max-w-[420px] flex items-center justify-center mb-4 will-change-transform"
                >
                  <AnimatePresence mode="wait" initial={false}>
                    {activeTab === 0 && <KnowledgeStage key="knowledge" />}
                    {activeTab === 1 && <IntegrationsStage key="integrations" />}
                    {activeTab === 2 && <ProvidersStage key="providers" />}
                    {activeTab === 3 && <AutomationStage key="automation" />}
                  </AnimatePresence>
                </motion.div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      ) : (
        /* ===================================================================
            MOBILE VIEWPORT: NATURAL SCROLL FLOW (< 1024px)
            Fullscreen hero with blooming aperture followed by touch-friendly mobile bento card
           =================================================================== */
        <div className="w-full flex flex-col gap-3 p-2">
          {/* Mobile Fullscreen Hero with Blooming Aperture */}
          <div className="w-full h-[calc(100dvh-16px)] rounded-[20px] overflow-hidden relative border border-black/[0.08] shadow-[0_12px_36px_-10px_rgba(0,0,0,0.08)]">
            {/* Animated Canvas with hardware-accelerated clipPath blooming */}
            <motion.div
              initial={
                isDirectOpen
                  ? false
                  : {
                      clipPath:
                        'inset(calc(50% - 44px) calc(50% - 95px) calc(50% - 44px) calc(50% - 95px) round 200px)',
                      opacity: 0,
                    }
              }
              animate={
                phase === 'blank'
                  ? {
                      clipPath:
                        'inset(calc(50% - 44px) calc(50% - 95px) calc(50% - 44px) calc(50% - 95px) round 200px)',
                      opacity: 0,
                    }
                  : phase === 'pill'
                    ? {
                        clipPath:
                          'inset(calc(50% - 44px) calc(50% - 95px) calc(50% - 44px) calc(50% - 95px) round 200px)',
                        opacity: 1,
                      }
                    : {
                        clipPath:
                          'inset(calc(0% + 0px) calc(0% + 0px) calc(0% + 0px) calc(0% + 0px) round 20px)',
                        opacity: 1,
                      }
              }
              transition={
                isDirectOpen
                  ? { duration: 0 }
                  : phase === 'pill'
                    ? { opacity: { duration: 0.45, ease: 'easeOut' } }
                    : phase === 'open'
                      ? { clipPath: { duration: 2.0, ease: [0.85, 0, 0.15, 1] } }
                      : { duration: 0 }
              }
              className="relative w-full h-full overflow-hidden"
            >
              {/* Live WebGL Shader Background */}
              <div className="absolute inset-0 pointer-events-none">
                <SkyGradient speed={phase === 'open' ? 90 : 120} />
              </div>

              {/* Cinematic Vignette */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-black/20 pointer-events-none" />
            </motion.div>

            {/* Mobile Hero Content (revealed on Phase 3 when phase === 'open') */}
            <AnimatePresence>
              {showContent && phase === 'open' && (
                <motion.div
                  initial={isDirectOpen ? false : { opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.65, ease: EASE_SMOOTH_OUT }}
                  className="absolute inset-0 z-20 w-full h-full p-6 flex flex-col justify-between pointer-events-auto"
                >
                  <div className="h-10" />

                  {/* Main Editorial Headline with Character Cascade */}
                  <div className="my-auto">
                    <h1 className="font-heading font-normal text-3xl sm:text-5xl leading-[1.04] text-white tracking-[-0.035em] drop-shadow flex flex-col">
                      <TextAnimate
                        text="One mind for your"
                        type="calmInUp"
                        delay={0}
                        splitBy="characters"
                        as="span"
                        className="font-heading font-normal text-3xl sm:text-5xl text-white drop-shadow tracking-[-0.035em]"
                      />
                      <TextAnimate
                        text="digital life."
                        type="calmInUp"
                        delay={0.25}
                        splitBy="characters"
                        as="span"
                        className="font-heading font-light opacity-95 text-3xl sm:text-5xl text-white drop-shadow mt-1 tracking-[-0.035em]"
                      />
                    </h1>
                    <TextAnimate
                      text="Multimodal intelligence datasets and AI-driven local runtime for personal operating systems."
                      type="shiftInUp"
                      delay={0.5}
                      splitBy="words"
                      as="p"
                      className="font-body text-white/90 text-xs sm:text-sm mt-4 leading-relaxed max-w-sm drop-shadow"
                    />
                  </div>

                  {/* Bottom Action Row: OrganicButton + Scroll to About Arrow */}
                  <div className="flex items-center gap-2 pt-2">
                    <OrganicButton
                      href="https://github.com/Wayn-Git/Amethyst"
                      label="Explore on GitHub"
                      variantColor="amethyst"
                      size="sm"
                      className="flex-1"
                      icon={<GitHubIcon className="w-3.5 h-3.5 text-white" />}
                    />
                    <button
                      type="button"
                      onClick={() => {
                        document
                          .getElementById('mobile-about')
                          ?.scrollIntoView({ behavior: 'smooth' });
                      }}
                      className="w-9 h-9 rounded-full bg-[#D5F278] text-[#181F2F] flex items-center justify-center shrink-0 cursor-pointer shadow-md active:scale-95 transition-transform"
                      title="Explore about section"
                    >
                      <ArrowUpRight className="w-4 h-4 stroke-[2.4]" />
                    </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Mobile About Bento Card with Drag Swipe */}
          <div id="mobile-about" className="w-full py-4">
            <div className="w-full max-w-xl mx-auto bg-white rounded-[22px] border border-black/[0.08] shadow-[0_12px_36px_-10px_rgba(0,0,0,0.06)] p-4 sm:p-6 flex flex-col gap-4 overflow-hidden">
              {/* Responsive Pill Tab Bar */}
              <div className="w-full bg-[#F5F6F4] p-1.5 rounded-2xl flex items-center gap-1.5 border border-black/[0.04] overflow-x-auto no-scrollbar scroll-smooth">
                {aboutTabs.map((tab, idx) => {
                  const isActive = activeTab === idx;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => setActiveTab(idx)}
                      className={`relative shrink-0 py-2 px-3.5 rounded-xl text-center transition-all cursor-pointer focus:outline-none ${
                        isActive
                          ? 'text-[#181F2F]'
                          : 'text-neutral-500 hover:text-neutral-800'
                      }`}
                    >
                      {isActive && (
                        <motion.div
                          layoutId="mobile-about-tab-indicator"
                          transition={{
                            type: 'spring',
                            stiffness: 400,
                            damping: 32,
                          }}
                          className="absolute inset-0 bg-white rounded-xl shadow-xs border border-black/[0.06]"
                        />
                      )}
                      <span className="relative z-10 font-heading text-xs font-semibold tracking-tight whitespace-nowrap block">
                        {tab.title}
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* 3D Nature Visual Window with Drag Support */}
              <motion.div
                drag="x"
                dragConstraints={{ left: 0, right: 0 }}
                dragElastic={0.2}
                onDragEnd={handleMobileDragEnd}
                className="relative w-full h-[280px] sm:h-[310px] rounded-2xl overflow-hidden border border-black/[0.08] shadow-inner flex items-center justify-center p-3 sm:p-4 select-none cursor-grab active:cursor-grabbing"
              >
                <img
                  src="/about-rock-meadow.jpg"
                  alt="Nature Rock Meadow Stage"
                  className="absolute inset-0 w-full h-full object-cover object-[center_65%] pointer-events-none select-none"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-black/10 pointer-events-none" />

                <div className="relative z-10 w-full max-w-[340px] flex items-center justify-center">
                  <AnimatePresence mode="wait" initial={false}>
                    {activeTab === 0 && (
                      <KnowledgeStage key="knowledge-m" isMobile />
                    )}
                    {activeTab === 1 && (
                      <IntegrationsStage key="integrations-m" isMobile />
                    )}
                    {activeTab === 2 && (
                      <ProvidersStage key="providers-m" isMobile />
                    )}
                    {activeTab === 3 && (
                      <AutomationStage key="automation-m" isMobile />
                    )}
                  </AnimatePresence>
                </div>

                <div className="absolute bottom-2.5 inset-x-0 flex items-center justify-between px-3.5 pointer-events-none z-20">
                  <span className="text-[10px] font-mono font-medium text-neutral-700 bg-white/90 backdrop-blur-md px-2.5 py-0.5 rounded-full border border-black/5 shadow-xs">
                    {activeTab + 1} / {aboutTabs.length}
                  </span>
                  <div className="flex items-center gap-1.5 bg-black/40 backdrop-blur-md px-2.5 py-1 rounded-full border border-white/10">
                    {aboutTabs.map((_, i) => (
                      <button
                        key={i}
                        type="button"
                        onClick={() => setActiveTab(i)}
                        className={`h-1.5 rounded-full transition-all duration-300 pointer-events-auto cursor-pointer ${
                          activeTab === i ? 'w-4 bg-[#D5F278]' : 'w-1.5 bg-white/50'
                        }`}
                        aria-label={`Jump to tab ${i + 1}`}
                      />
                    ))}
                  </div>
                </div>
              </motion.div>

              {/* Dynamic Narrative Copy */}
              <div className="flex flex-col gap-2.5 pt-1">
                <AnimatePresence mode="wait" initial={false}>
                  <motion.div
                    key={aboutTabs[activeTab].id}
                    initial={{ opacity: 0, y: 8, filter: 'blur(2px)' }}
                    animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                    exit={{ opacity: 0, y: -6, filter: 'blur(2px)' }}
                    transition={{ duration: 0.25, ease: EASE_SMOOTH_OUT }}
                  >
                    <div className="flex items-baseline justify-between gap-2">
                      <h3 className="font-heading font-medium text-2xl sm:text-3xl text-[#181F2F] tracking-tight">
                        {aboutTabs[activeTab].heading}
                      </h3>
                      <span className="text-[11px] font-mono text-[#607254] font-medium shrink-0">
                        {aboutTabs[activeTab].subtitle}
                      </span>
                    </div>
                    <p className="font-body text-xs sm:text-sm text-[#181F2F]/75 leading-relaxed mt-1.5">
                      {aboutTabs[activeTab].description}
                    </p>
                  </motion.div>
                </AnimatePresence>

                {/* Mobile CTA */}
                <div className="pt-2 flex items-center justify-between gap-3 border-t border-black/[0.05]">
                  <OrganicButton
                    href="https://github.com/Wayn-Git/Amethyst"
                    label={aboutTabs[activeTab].cta}
                    variantColor="amethyst"
                    size="sm"
                    icon={<ArrowRight className="organic-icon stroke-[2] transition-transform duration-200 group-hover/organic:translate-x-1" />}
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
