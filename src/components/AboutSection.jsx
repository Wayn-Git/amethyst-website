import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence, useScroll } from 'motion/react';
import {
  CheckCircle2,
  ShieldCheck,
  Cpu,
  ArrowRight,
  Workflow,
  ChevronLeft,
  ChevronRight,
  Sparkles,
  Zap,
  Cloud,
  Plus,
  Terminal,
  Globe,
  Database,
  Search,
  User,
  Link2,
  MessageSquare,
} from 'lucide-react';
import OrganicButton from './ui/OrganicButton';

// Reusable Stage 0 Visual: Automation Chat Tablet
export function AutomationStage({ isMobile = false }) {
  return (
    <motion.div
      key="stage-automation"
      initial={{ opacity: 0, y: 16, scale: 0.96 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: -16, scale: 0.96 }}
      transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
      className="w-full"
    >
      <div className={`bg-white rounded-2xl ${isMobile ? 'p-3.5 shadow-lg' : 'p-5 sm:p-6 shadow-[0_24px_60px_-10px_rgba(0,0,0,0.22)]'} border border-black/[0.06]`}>
        {/* Top Messaging Channels Pill */}
        <div className={`flex items-center justify-center gap-2 bg-neutral-100/90 rounded-xl ${isMobile ? 'py-1 px-2 mb-2 max-w-[160px]' : 'py-2 px-3 mb-5 max-w-[210px]'} mx-auto border border-black/[0.04]`}>
          <span className="w-3.5 h-3.5 sm:w-5 sm:h-5 rounded-lg bg-gradient-to-tr from-[#7522B8] via-[#8B5CF6] to-[#C47CF9] text-white flex items-center justify-center text-[8px] sm:text-[10px] font-bold shadow-[0_0_12px_rgba(139,92,246,0.45)]">
            A
          </span>
          <span className="w-3 h-3 sm:w-4 sm:h-4 rounded-full bg-[#25D366] text-white flex items-center justify-center text-[7px] sm:text-[9px] font-bold">
            W
          </span>
          <span className="w-3 h-3 sm:w-4 sm:h-4 rounded-full bg-[#229ED9] text-white flex items-center justify-center text-[7px] sm:text-[9px] font-bold">
            T
          </span>
          <span className="w-3 h-3 sm:w-4 sm:h-4 rounded-full bg-gradient-to-tr from-[#FD1D1D] to-[#833AB4] text-white flex items-center justify-center text-[7px] sm:text-[9px] font-bold">
            I
          </span>
          <span className="w-3 h-3 sm:w-4 sm:h-4 rounded-full bg-[#0084FF] text-white flex items-center justify-center text-[7px] sm:text-[9px] font-bold">
            M
          </span>
        </div>

        {/* User Query Bubble */}
        <div className={`flex items-start gap-2 bg-neutral-50 rounded-xl ${isMobile ? 'p-2' : 'p-3'} border border-black/[0.04]`}>
          <div className="w-5 h-5 sm:w-7 sm:h-7 rounded-full bg-neutral-800 text-white shrink-0 flex items-center justify-center text-[9px] sm:text-[11px] font-semibold">
            M
          </div>
          <div className="flex-1 text-[10px] sm:text-xs font-body">
            <div className="flex items-center justify-between">
              <span className="font-heading font-semibold text-[#181F2F]">
                Marcus
              </span>
              <span className="font-mono text-[8px] sm:text-[10px] text-neutral-400">
                #SH-24819
              </span>
            </div>
            <p className="font-body text-neutral-700 mt-0.5 leading-snug">
              Hey, I ordered yesterday. Where is it?
            </p>
          </div>
        </div>

        {/* Process Tag */}
        <div className={`flex justify-end ${isMobile ? 'my-1.5' : 'my-3'}`}>
          <span className="inline-flex items-center gap-1.5 text-[8px] sm:text-[10px] font-mono bg-neutral-100 text-neutral-600 px-2 sm:px-2.5 py-0.5 sm:py-1 rounded-md border border-neutral-200">
            <Workflow className="w-2.5 h-2.5 sm:w-3 sm:h-3 text-[#607254]" />
            <span>&lt;&gt; Order lookup</span>
          </span>
        </div>

        {/* AI Fulfillment Bubble */}
        <div className={`bg-white rounded-xl ${isMobile ? 'p-2' : 'p-3.5'} border border-emerald-500/25 shadow-xs bg-gradient-to-b from-white to-emerald-50/20`}>
          <div className="flex items-center gap-1.5 text-[10px] sm:text-xs font-semibold text-emerald-700 mb-0.5 font-body">
            <CheckCircle2 className="w-3 h-3 sm:w-3.5 sm:h-3.5 fill-emerald-600 text-white" />
            <span>Found it</span>
          </div>
          <p className="font-body text-[10px] sm:text-xs text-neutral-800 leading-snug">
            Status: Out for delivery today (3–6pm).
          </p>
          <p className="font-body text-[9px] sm:text-xs text-neutral-500 mt-0.5 leading-snug">
            Do you want delivery updates here on WhatsApp?
          </p>
        </div>
      </div>
    </motion.div>
  );
}

// Reusable Stage 1 Visual: Integrations 6-Tile Grid + Mini Dock
export function IntegrationsStage({ isMobile = false }) {
  const items = [
    { name: 'Slack', detail: '12 channels', color: 'bg-emerald-500/10 text-emerald-600' },
    { name: 'Sentry', detail: '3 projects', color: 'bg-purple-500/10 text-purple-600' },
    { name: 'GitHub', detail: '5 repos', color: 'bg-neutral-800/10 text-neutral-800' },
    { name: 'Linear', detail: '2 teams', color: 'bg-blue-500/10 text-blue-600' },
    { name: 'HubSpot', detail: '12 channels', color: 'bg-orange-500/10 text-orange-600' },
    { name: 'Gmail', detail: '3 inboxes', color: 'bg-red-500/10 text-red-600' },
  ];

  return (
    <motion.div
      key="stage-integrations"
      initial={{ opacity: 0, y: 16, scale: 0.96 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: -16, scale: 0.96 }}
      transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
      className={`w-full flex flex-col items-center ${isMobile ? 'gap-2.5' : 'gap-4'}`}
    >
      <div className={`grid grid-cols-2 ${isMobile ? 'gap-2' : 'gap-2.5'} w-full`}>
        {items.map((item, i) => (
          <motion.div
            key={item.name}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.03, duration: 0.25 }}
            className={`bg-white/95 backdrop-blur-md rounded-xl ${isMobile ? 'p-2' : 'p-3'} shadow-md border border-white/80 flex items-center gap-2.5 hover:translate-y-[-2px] transition-transform`}
          >
            <div className={`${isMobile ? 'w-6 h-6 text-[10px]' : 'w-8 h-8 text-xs'} rounded-lg flex items-center justify-center font-bold ${item.color}`}>
              {item.name[0]}
            </div>
            <div>
              <div className={`font-heading font-semibold ${isMobile ? 'text-[11px]' : 'text-xs'} text-[#181F2F]`}>
                {item.name}
              </div>
              <div className={`font-body ${isMobile ? 'text-[9px]' : 'text-[10px]'} text-neutral-400`}>
                {item.detail}
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      <div className={`bg-white/90 backdrop-blur-md rounded-full ${isMobile ? 'px-3.5 py-1 text-[10px]' : 'px-5 py-2 text-xs'} shadow-lg border border-white/60 flex items-center gap-3 font-mono text-neutral-600`}>
        <span className="flex items-center gap-1.5">
          <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
          <span>6 Active Connectors</span>
        </span>
        <span className="text-neutral-300">|</span>
        <span className="text-neutral-500">Zero Cloud Relays</span>
      </div>
    </motion.div>
  );
}

// Reusable Stage 2 Visual: Model Providers Mesh & Extensible Catalog
export function ProvidersStage({ isMobile = false }) {
  const providers = [
    {
      name: 'OpenCode Zen',
      tag: 'Free · High Context',
      icon: Terminal,
      color: 'bg-purple-500/10 text-[#873FFF]',
    },
    {
      name: 'OpenRouter',
      tag: 'Free Models Hub',
      icon: Globe,
      color: 'bg-blue-500/10 text-blue-600',
    },
    {
      name: 'Groq',
      tag: '~500 tok/s · LPU',
      icon: Zap,
      color: 'bg-orange-500/10 text-orange-600',
    },
    {
      name: 'Cloudflare',
      tag: 'Workers AI Edge',
      icon: Cloud,
      color: 'bg-amber-500/10 text-amber-600',
    },
    {
      name: 'KiloCode',
      tag: 'Free Dev API',
      icon: Cpu,
      color: 'bg-emerald-500/10 text-emerald-600',
    },
    {
      name: 'Add Custom',
      tag: 'BYOK / Ollama',
      icon: Plus,
      color: 'border border-dashed border-neutral-300 bg-neutral-50/80 text-neutral-500',
      isCustom: true,
    },
  ];

  return (
    <motion.div
      key="stage-providers"
      initial={{ opacity: 0, y: 16, scale: 0.96 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: -16, scale: 0.96 }}
      transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
      className="w-full"
    >
      <div
        className={`bg-white/95 backdrop-blur-md rounded-2xl ${
          isMobile ? 'p-3' : 'p-4 sm:p-5'
        } shadow-[0_20px_50px_rgba(0,0,0,0.18)] border border-white/70 flex flex-col ${
          isMobile ? 'gap-2' : 'gap-3'
        }`}
      >
        {/* Top Header with Mesh Status */}
        <div className="flex items-center justify-between border-b border-black/[0.06] pb-2">
          <div className="flex items-center gap-1.5 sm:gap-2">
            <Sparkles className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#873FFF]" />
            <span
              className={`font-heading font-semibold ${
                isMobile ? 'text-[11px]' : 'text-xs'
              } text-[#181F2F]`}
            >
              Universal Model Mesh
            </span>
          </div>
          <span className="font-mono text-[9px] sm:text-[10px] bg-purple-50 text-[#873FFF] px-2 py-0.5 rounded-full border border-purple-200/80 flex items-center gap-1">
            <span className="w-1.5 h-1.5 rounded-full bg-[#873FFF] animate-pulse" />
            <span>5 Free Connected</span>
          </span>
        </div>

        {/* 6-Grid Provider Catalog */}
        <div className={`grid grid-cols-2 ${isMobile ? 'gap-1.5' : 'gap-2'} w-full`}>
          {providers.map((item, i) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.name}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.03, duration: 0.25 }}
                className={`bg-white rounded-xl ${
                  isMobile ? 'p-1.5' : 'p-2 sm:p-2.5'
                } border ${
                  item.isCustom
                    ? 'border-dashed border-neutral-300 bg-neutral-50/60'
                    : 'border-black/[0.06] shadow-xs'
                } flex items-center gap-2 hover:translate-y-[-1px] transition-transform`}
              >
                <div
                  className={`${
                    isMobile ? 'w-6 h-6' : 'w-7 h-7 sm:w-8 sm:h-8'
                  } rounded-lg flex items-center justify-center shrink-0 ${item.color}`}
                >
                  <Icon className={`${isMobile ? 'w-3 h-3' : 'w-3.5 h-3.5 sm:w-4 sm:h-4'}`} />
                </div>
                <div className="min-w-0 flex-1">
                  <div
                    className={`font-heading font-semibold ${
                      isMobile ? 'text-[10px]' : 'text-[11px] sm:text-xs'
                    } text-[#181F2F] truncate`}
                  >
                    {item.name}
                  </div>
                  <div
                    className={`font-body ${
                      isMobile ? 'text-[8.5px]' : 'text-[9.5px]'
                    } text-neutral-400 truncate`}
                  >
                    {item.tag}
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Bottom Extensibility & Failover Footer */}
        <div
          className={`bg-neutral-50 rounded-xl ${
            isMobile ? 'py-1 px-2 text-[9px]' : 'py-1.5 px-3 text-[10px]'
          } border border-black/[0.04] flex items-center justify-between font-mono text-neutral-600`}
        >
          <div className="flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
            <span className="font-medium text-[#181F2F]">Zero Subscription Tolls</span>
          </div>
          <span className="text-neutral-300">|</span>
          <span className="text-neutral-500">Auto-Failover</span>
        </div>
      </div>
    </motion.div>
  );
}

// Backward-compatible alias
export const IntelligenceStage = ProvidersStage;

// Reusable Stage 0 Visual: Personal Knowledge Base & Agent Memory
export function KnowledgeStage({ isMobile = false }) {
  const knowledgeItems = [
    {
      title: 'Notes About You & Bio',
      meta: 'Preferences, work style, habits & personal context',
      tag: '#about-me',
      icon: User,
      color: 'bg-purple-500/10 text-[#873FFF]',
    },
    {
      title: 'Saved Links, Twitter & Instagram',
      meta: 'x.com threads, IG inspiration, bookmarks & websites',
      tag: '#links',
      icon: Link2,
      color: 'bg-blue-500/10 text-blue-600',
    },
    {
      title: 'Episodic Conversation Memory',
      meta: 'Things the agent remembers from your past chats',
      tag: '#recalled',
      icon: MessageSquare,
      color: 'bg-emerald-500/10 text-emerald-600',
    },
  ];

  return (
    <motion.div
      key="stage-knowledge"
      initial={{ opacity: 0, y: 16, scale: 0.96 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: -16, scale: 0.96 }}
      transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
      className="w-full"
    >
      <div
        className={`bg-white/95 backdrop-blur-md rounded-2xl ${
          isMobile ? 'p-3' : 'p-4 sm:p-5'
        } shadow-[0_20px_50px_rgba(0,0,0,0.18)] border border-white/70 flex flex-col ${
          isMobile ? 'gap-2' : 'gap-2.5'
        }`}
      >
        {/* Top Header with Agent Access Status */}
        <div className="flex items-center justify-between border-b border-black/[0.06] pb-2">
          <div className="flex items-center gap-1.5 sm:gap-2">
            <div className="w-5 h-5 sm:w-6 sm:h-6 rounded-lg bg-gradient-to-tr from-[#7522B8]/20 via-[#8B5CF6]/25 to-[#C47CF9]/20 border border-[#873FFF]/30 flex items-center justify-center text-[#873FFF]">
              <Database className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
            </div>
            <span
              className={`font-heading font-semibold ${
                isMobile ? 'text-[11px]' : 'text-xs sm:text-[13px]'
              } text-[#181F2F]`}
            >
              Personal Knowledge & Memory
            </span>
          </div>
          <span className="font-mono text-[9px] sm:text-[10px] bg-purple-50 text-[#873FFF] px-2 py-0.5 rounded-full border border-purple-200/80 flex items-center gap-1">
            <span className="w-1.5 h-1.5 rounded-full bg-[#873FFF] animate-pulse" />
            <span>Agent Accessed</span>
          </span>
        </div>

        {/* Quick Search / Retrieval Input Mockup (Desktop) */}
        {!isMobile && (
          <div className="flex items-center gap-2 bg-neutral-50 rounded-xl px-2.5 py-1.5 border border-black/[0.04]">
            <Search className="w-3.5 h-3.5 text-neutral-400 shrink-0" />
            <span className="font-body text-[11px] text-neutral-600 truncate">
              "Find notes about me & Twitter links from yesterday's chat..."
            </span>
          </div>
        )}

        {/* Knowledge & Data Items Stack */}
        <div className="flex flex-col gap-1.5 w-full">
          {(isMobile ? knowledgeItems.slice(0, 2) : knowledgeItems).map((item, i) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.04, duration: 0.22 }}
                className={`bg-white rounded-xl ${
                  isMobile ? 'p-1.5' : 'p-2'
                } border border-black/[0.05] shadow-xs flex items-center justify-between gap-2 hover:translate-y-[-1px] transition-transform`}
              >
                <div className="flex items-center gap-2 min-w-0">
                  <div
                    className={`${
                      isMobile ? 'w-6 h-6' : 'w-7 h-7'
                    } rounded-lg flex items-center justify-center shrink-0 ${item.color}`}
                  >
                    <Icon className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
                  </div>
                  <div className="min-w-0">
                    <div
                      className={`font-heading font-semibold ${
                        isMobile ? 'text-[10px]' : 'text-[11px] sm:text-xs'
                      } text-[#181F2F] truncate`}
                    >
                      {item.title}
                    </div>
                    <div
                      className={`font-body ${
                        isMobile ? 'text-[8.5px]' : 'text-[9.5px]'
                      } text-neutral-400 truncate`}
                    >
                      {item.meta}
                    </div>
                  </div>
                </div>
                <span className="font-mono text-[8.5px] sm:text-[9.5px] bg-neutral-100 text-neutral-600 px-1.5 py-0.5 rounded shrink-0">
                  {item.tag}
                </span>
              </motion.div>
            );
          })}
        </div>

        {/* Bottom Hardware Enclave Privacy & Autonomous Recall Footer */}
        <div className="w-full grid grid-cols-2 gap-1.5 text-left pt-1.5 border-t border-black/[0.06]">
          <div className="bg-neutral-50 rounded-lg p-1.5 sm:p-2 border border-black/[0.04]">
            <span className="text-[8.5px] sm:text-[9px] font-mono text-neutral-400 block">
              Autonomous Recall
            </span>
            <span className="text-[10.5px] sm:text-[11px] font-semibold text-emerald-600 flex items-center gap-1">
              <ShieldCheck className="w-3 h-3" />
              <span>Real-Time Memory</span>
            </span>
          </div>
          <div className="bg-neutral-50 rounded-lg p-1.5 sm:p-2 border border-black/[0.04]">
            <span className="text-[8.5px] sm:text-[9px] font-mono text-neutral-400 block">
              Storage Privacy
            </span>
            <span className="text-[10.5px] sm:text-[11px] font-semibold text-[#181F2F]">
              100% Local · Zero Cloud
            </span>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

// Backward-compatible alias
export const SecurityStage = KnowledgeStage;

// Tab definitions matching TwelveMei layout tailored for Amethyst
export const aboutTabs = [
  {
    id: 'knowledge',
    title: 'Knowledge Base',
    subtitle: 'Notes, Links & Memory',
    heading: 'Your Personal Knowledge Base',
    description:
      'Notes about you, saved links across Instagram, Twitter, and the web, and custom resources—organized, tagged, and autonomously accessed by the agent itself. Amethyst synthesizes episodic conversation memory, remembering your habits, personal preferences, and past decisions over time.',
    cta: 'Explore Knowledge Base',
  },
  {
    id: 'integrations',
    title: 'Integrations',
    subtitle: 'Universal Ecosystem',
    heading: 'Integrations',
    description:
      'Connect all your essential tools and data sources effortlessly, creating a unified ecosystem for your operating system. From messaging to devtools, everything synchronizes in real time.',
    cta: 'Build your Ecosystem',
  },
  {
    id: 'providers',
    title: 'Providers',
    subtitle: 'Free Frontier Models',
    heading: 'Free Model Providers',
    description:
      'Connect out of the box to leading free model providers including OpenCode Zen, OpenRouter, Groq, Cloudflare Workers AI, and KiloCode. Seamlessly hot-swap runtimes, eliminate recurring subscription tolls, and plug in your own custom endpoints with zero lock-in.',
    cta: 'Explore Providers',
  },
  {
    id: 'automation',
    title: 'Automation',
    subtitle: 'Smart AI Workflows',
    heading: 'Automation',
    description:
      'Automate repetitive tasks and streamline your personal workflow with our intuitive, AI-driven process builders. Every routine operation executes locally with continuous contextual awareness.',
    cta: 'Meet your Productivity',
  },
];

export default function AboutSection() {
  const containerRef = useRef(null);
  const [activeTab, setActiveTab] = useState(() => {
    if (typeof window !== 'undefined') return 0;
    const tabParam = new URLSearchParams(window.location.search).get('tab');
    if (tabParam === '0' || tabParam === 'knowledge' || tabParam === 'security') return 0;
    if (tabParam === '1' || tabParam === 'integrations') return 1;
    if (tabParam === '2' || tabParam === 'intelligence' || tabParam === 'providers') return 2;
    if (tabParam === '3' || tabParam === 'automation') return 3;
    return 0;
  });
  const [isDesktop, setIsDesktop] = useState(false);
  const isClickingTab = useRef(false);

  // Detect desktop screen width for pinning behavior
  useEffect(() => {
    const checkDesktop = () => {
      setIsDesktop(window.innerWidth >= 1024);
    };
    checkDesktop();
    window.addEventListener('resize', checkDesktop);
    return () => window.removeEventListener('resize', checkDesktop);
  }, []);

  // Framer Motion scroll progress across the pinned runway
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end'],
  });

  // Sync scroll progress to active tab on desktop
  useEffect(() => {
    if (!isDesktop) return;

    const unsubscribe = scrollYProgress.on('change', (latest) => {
      if (isClickingTab.current) return;
      // Map 0 -> 1 progress to 4 steps
      const step = Math.min(3, Math.max(0, Math.floor(latest * 4)));
      setActiveTab(step);
    });

    return () => unsubscribe();
  }, [isDesktop, scrollYProgress]);

  const tabs = aboutTabs;

  // Handle Tab Click (Smooth scroll to step on desktop, direct state switch on mobile)
  const handleTabClick = (index) => {
    setActiveTab(index);
    if (!isDesktop || !containerRef.current) return;

    isClickingTab.current = true;
    const containerTop = containerRef.current.offsetTop;
    const containerHeight = containerRef.current.offsetHeight;
    const scrollTarget = containerTop + (index / 4) * (containerHeight - window.innerHeight) + 50;

    window.scrollTo({
      top: scrollTarget,
      behavior: 'smooth',
    });

    setTimeout(() => {
      isClickingTab.current = false;
    }, 700);
  };

  // Touch Swipe Handler for Mobile
  const handleDragEnd = (_, info) => {
    const swipeThreshold = 40;
    if (info.offset.x < -swipeThreshold) {
      // Swiped Left -> Next
      setActiveTab((prev) => Math.min(tabs.length - 1, prev + 1));
    } else if (info.offset.x > swipeThreshold) {
      // Swiped Right -> Prev
      setActiveTab((prev) => Math.max(0, prev - 1));
    }
  };

  return (
    <section
      id="about"
      ref={containerRef}
      className={`relative w-full bg-[#F7F7F5] ${
        isDesktop ? 'h-[320vh]' : 'py-3'
      }`}
    >
      {/* ========================================================
          DESKTOP VIEWPORT PINNED STAGE (>= 1024px)
         ======================================================== */}
      {isDesktop ? (
        <div className="sticky top-3 h-[calc(100vh-24px)] w-full px-2 sm:px-2.5 md:px-3 flex items-center justify-center">
          <div className="w-full h-full grid grid-cols-12 gap-3.5 max-w-[1680px] mx-auto">
            
            {/* LEFT CARD: TABS & EDITORIAL NARRATIVE */}
            <div className="col-span-6 bg-white rounded-[20px] border border-black/[0.08] shadow-[0_12px_36px_-10px_rgba(0,0,0,0.06)] p-8 md:p-10 flex flex-col justify-between overflow-hidden">
              <div>
                {/* 4 Tabs Bar */}
                <div className="grid grid-cols-4 gap-2 border-b border-black/[0.06] pb-3">
                  {tabs.map((tab, idx) => {
                    const isActive = activeTab === idx;
                    return (
                      <button
                        key={tab.id}
                        type="button"
                        onClick={() => handleTabClick(idx)}
                        className="group relative text-left py-2 px-1 focus:outline-none cursor-pointer transition-colors"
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

                        {/* Active Sliding Indicator (TwelveMei organic sage green) */}
                        {isActive && (
                          <motion.div
                            layoutId="active-about-tab-indicator"
                            transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                            className="absolute -bottom-[13px] left-0 right-0 h-[2.5px] bg-[#607254] rounded-full"
                          />
                        )}
                      </button>
                    );
                  })}
                </div>

                {/* Editorial Headline & Narrative Copy */}
                <div className="mt-14 md:mt-24 min-h-[190px]">
                  <AnimatePresence mode="wait" initial={false}>
                    <motion.div
                      key={tabs[activeTab].id}
                      initial={{ opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -8 }}
                      transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                    >
                      <h2 className="font-heading font-medium text-4xl sm:text-5xl md:text-[54px] text-[#181F2F] tracking-tight leading-[1.05]">
                        {tabs[activeTab].heading}
                      </h2>
                      <p className="font-body text-sm sm:text-base text-[#181F2F]/80 leading-relaxed max-w-lg mt-5">
                        {tabs[activeTab].description}
                      </p>
                    </motion.div>
                  </AnimatePresence>
                </div>
              </div>

              {/* Bottom CTA Button */}
              <div className="pt-8 mt-6">
                <AnimatePresence mode="wait" initial={false}>
                  <motion.div
                    key={tabs[activeTab].cta}
                    initial={{ opacity: 0, scale: 0.98 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.98 }}
                    transition={{ duration: 0.2 }}
                  >
                    <OrganicButton
                      href="https://github.com/Wayn-Git/Amethyst"
                      label={tabs[activeTab].cta}
                      variantColor="amethyst"
                      size="sm"
                      icon={
                        <ArrowRight className="organic-icon stroke-[2] transition-transform duration-200 group-hover/organic:translate-x-1" />
                      }
                    />
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>

            {/* RIGHT CARD: 3D NATURE ROCK STAGE & FLOATING CARDS */}
            <div className="col-span-6 rounded-[20px] overflow-hidden relative h-full border border-black/[0.08] shadow-[0_12px_36px_-10px_rgba(0,0,0,0.06)] flex items-center justify-center p-6 md:p-8">
              <img
                src="/about-rock-meadow.jpg"
                alt="Nature Rock Meadow Stage"
                className="absolute inset-0 w-full h-full object-cover object-[center_65%] pointer-events-none select-none"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/15 via-transparent to-black/5 pointer-events-none" />

              <div className="relative z-10 w-full max-w-[440px] flex items-center justify-center mb-6">
                <AnimatePresence mode="wait" initial={false}>
                  {activeTab === 0 && <KnowledgeStage key="knowledge" />}
                  {activeTab === 1 && <IntegrationsStage key="integrations" />}
                  {activeTab === 2 && <ProvidersStage key="providers" />}
                  {activeTab === 3 && <AutomationStage key="automation" />}
                </AnimatePresence>
              </div>
            </div>

          </div>
        </div>
      ) : (
        /* ========================================================
            MOBILE VIEWPORT UNIFIED BENTO (< 1024px)
            "phone thing figured out" - unified, touch-swipeable,
            everything visible at once without scroll-trapping!
           ======================================================== */
        <div className="w-full px-2 sm:px-3">
          <div className="w-full max-w-xl mx-auto bg-white rounded-[20px] border border-black/[0.08] shadow-[0_12px_36px_-10px_rgba(0,0,0,0.06)] p-4 sm:p-5 flex flex-col gap-3.5 overflow-hidden">
            
            {/* Top: Sleek Segmented Pill Tab Bar (No broken 2x2 wrapping) */}
            <div className="w-full bg-[#F5F6F4] p-1 rounded-xl flex items-center gap-1 border border-black/[0.04]">
              {tabs.map((tab, idx) => {
                const isActive = activeTab === idx;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setActiveTab(idx)}
                    className={`relative flex-1 py-1.5 px-1 rounded-lg text-center transition-all cursor-pointer focus:outline-none ${
                      isActive ? 'text-[#181F2F]' : 'text-neutral-500 hover:text-neutral-800'
                    }`}
                  >
                    {isActive && (
                      <motion.div
                        layoutId="mobile-about-tab-indicator"
                        transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                        className="absolute inset-0 bg-white rounded-lg shadow-xs border border-black/[0.06]"
                      />
                    )}
                    <span className="relative z-10 font-heading text-[11px] sm:text-xs font-semibold tracking-tight block truncate">
                      {tab.title}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Middle: 3D Nature Visual Window with Touch Swipe Support */}
            <motion.div
              drag="x"
              dragConstraints={{ left: 0, right: 0 }}
              dragElastic={0.2}
              onDragEnd={handleDragEnd}
              className="relative w-full h-[255px] sm:h-[285px] rounded-2xl overflow-hidden border border-black/[0.08] shadow-inner flex items-center justify-center p-3 sm:p-4 select-none cursor-grab active:cursor-grabbing"
            >
              <img
                src="/about-rock-meadow.jpg"
                alt="Nature Rock Meadow Stage"
                className="absolute inset-0 w-full h-full object-cover object-[center_65%] pointer-events-none select-none"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-black/10 pointer-events-none" />

              {/* Floating UI Elements inside */}
              <div className="relative z-10 w-full max-w-[340px] flex items-center justify-center">
                <AnimatePresence mode="wait" initial={false}>
                  {activeTab === 0 && <KnowledgeStage key="knowledge-m" isMobile />}
                  {activeTab === 1 && <IntegrationsStage key="integrations-m" isMobile />}
                  {activeTab === 2 && <ProvidersStage key="providers-m" isMobile />}
                  {activeTab === 3 && <AutomationStage key="automation-m" isMobile />}
                </AnimatePresence>
              </div>

              {/* Step Badge & Progress Dots */}
              <div className="absolute bottom-2 inset-x-0 flex items-center justify-between px-3 pointer-events-none z-20">
                <span className="text-[10px] font-mono font-medium text-neutral-700 bg-white/90 backdrop-blur-md px-2 py-0.5 rounded-full border border-black/5 shadow-xs">
                  {activeTab + 1} / {tabs.length}
                </span>

                {/* Progress Indicators */}
                <div className="flex items-center gap-1.5 bg-black/30 backdrop-blur-md px-2 py-1 rounded-full">
                  {tabs.map((_, i) => (
                    <button
                      key={i}
                      type="button"
                      onClick={() => setActiveTab(i)}
                      className={`h-1.5 rounded-full transition-all duration-300 pointer-events-auto cursor-pointer ${
                        activeTab === i ? 'w-4 bg-white' : 'w-1.5 bg-white/50'
                      }`}
                      aria-label={`Jump to tab ${i + 1}`}
                    />
                  ))}
                </div>
              </div>
            </motion.div>

            {/* Bottom: Dynamic Narrative & Interactive CTA Bar */}
            <div className="flex flex-col gap-2.5 pt-1">
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={tabs[activeTab].id}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.25 }}
                >
                  <div className="flex items-baseline justify-between gap-2">
                    <h3 className="font-heading font-medium text-2xl sm:text-3xl text-[#181F2F] tracking-tight">
                      {tabs[activeTab].heading}
                    </h3>
                    <span className="text-[11px] font-mono text-[#607254] font-medium shrink-0">
                      {tabs[activeTab].subtitle}
                    </span>
                  </div>
                  <p className="font-body text-xs sm:text-sm text-[#181F2F]/75 leading-relaxed mt-1.5">
                    {tabs[activeTab].description}
                  </p>
                </motion.div>
              </AnimatePresence>

              {/* Action Buttons Row */}
              <div className="pt-2 flex items-center justify-between gap-3 border-t border-black/[0.05]">
                <button
                  type="button"
                  className="bg-[#181F2F] hover:bg-[#121622] text-white px-5 py-2.5 rounded-xl font-heading text-xs font-semibold tracking-wide flex items-center gap-2 shadow-xs transition-all active:scale-95 cursor-pointer"
                >
                  <span>{tabs[activeTab].cta}</span>
                  <ArrowRight className="w-3.5 h-3.5 text-white/70" />
                </button>

                {/* Arrow Step Navigation */}
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => setActiveTab((prev) => Math.max(0, prev - 1))}
                    disabled={activeTab === 0}
                    aria-label="Previous tab"
                    className="w-8 h-8 rounded-lg bg-neutral-100 hover:bg-neutral-200 disabled:opacity-30 disabled:pointer-events-none flex items-center justify-center text-[#181F2F] transition-all cursor-pointer active:scale-95"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveTab((prev) => Math.min(tabs.length - 1, prev + 1))}
                    disabled={activeTab === tabs.length - 1}
                    aria-label="Next tab"
                    className="w-8 h-8 rounded-lg bg-neutral-100 hover:bg-neutral-200 disabled:opacity-30 disabled:pointer-events-none flex items-center justify-center text-[#181F2F] transition-all cursor-pointer active:scale-95"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>

          </div>
        </div>
      )}
    </section>
  );
}
