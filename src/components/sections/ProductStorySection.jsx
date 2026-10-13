import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Lock,
  Unlock,
  ShoppingCart,
  CreditCard,
  Send,
  Plus,
  Mic,
  Globe,
  FileText,
  Check,
  Eye,
  EyeOff,
  Cpu,
  Wifi,
  Battery,
  Play,
  RotateCcw,
} from 'lucide-react';
import HorizontalIconicSkeleton from '../ui/HorizontalIconicSkeleton';
import InViewTitle from '../ui/InViewTitle';

// Viewport trigger configuration for reliable, fluid scroll reveals
const viewportConfig = { once: true, amount: 0.15 };

// Snappy spring config aligned with Emil Kowalski design engineering principles
const snappySpring = { type: 'spring', stiffness: 400, damping: 30 };

export default function ProductStorySection() {
  // =========================================================================
  // Block 1 Interactive States: Goals & Ideas Checkboxes
  // =========================================================================
  const [goals, setGoals] = useState([
    { id: 'savings', label: 'Monthly Savings Goal', category: 'Finance', checked: false },
    { id: 'calendar', label: 'Email Calendar Sync', category: 'Productivity', checked: false },
    { id: 'tennis', label: 'Learn to Play Tennis', category: 'Lifestyle', checked: false },
    { id: 'worldcup', label: 'World Cup Round 16', category: 'Events', checked: true },
  ]);

  const [activeIdeaId, setActiveIdeaId] = useState('tennis');

  const toggleGoal = (id) => {
    setGoals((prev) =>
      prev.map((g) => (g.id === id ? { ...g, checked: !g.checked } : g))
    );
  };

  const completedGoalsCount = goals.filter((g) => g.checked).length;

  // =========================================================================
  // Block 2 Interactive States: Local Credential Store / Vault
  // =========================================================================
  const [credDomain, setCredDomain] = useState('www.example.com');
  const [credUser, setCredUser] = useState('aadilansari@email.com');
  const [credPass, setCredPass] = useState('SuperSecret987!');
  const [showPass, setShowPass] = useState(false);
  const [credSaved, setCredSaved] = useState(false);
  const [vaultUnlocked, setVaultUnlocked] = useState(true);

  const handleSaveCredential = (e) => {
    e.preventDefault();
    setCredSaved(true);
    setTimeout(() => setCredSaved(false), 2600);
  };

  // =========================================================================
  // Block 3 Interactive States: Action Approval (Deterministic Checkpoint)
  // =========================================================================
  const [approvalDecision, setApprovalDecision] = useState(null); // 'allow' | 'deny' | null

  // =========================================================================
  // Block 4 Interactive States: Quick Replies in Chat
  // =========================================================================
  const [userChatMessages, setUserChatMessages] = useState([
    { id: 'm1', text: 'Omg I forgot! 😅', time: '9:42 AM' },
  ]);
  const [quickReplyAdded, setQuickReplyAdded] = useState(false);

  const handleQuickReply = (text) => {
    if (quickReplyAdded) return;
    setUserChatMessages((prev) => [
      ...prev,
      { id: Date.now().toString(), text, time: '9:43 AM' },
    ]);
    setQuickReplyAdded(true);
  };

  // =========================================================================
  // Block 5 Interactive States: Cinema Seats Selection
  // =========================================================================
  const [selectedSeats, setSelectedSeats] = useState([20, 21]); // Default selected seats
  const [hoveredSeat, setHoveredSeat] = useState(null);

  const toggleSeat = (idx) => {
    setSelectedSeats((prev) =>
      prev.includes(idx) ? prev.filter((i) => i !== idx) : [...prev, idx]
    );
  };

  return (
    <section
      id="product-story"
      className="w-full text-[#181F2F] overflow-hidden relative selection:bg-[#873FFF] selection:text-white border-t border-black/[0.06]"
    >
      {/* =====================================================================
          STORY BLOCK 1: Proactively helps with your goals and suggests ideas
          Layout: Visual on Left, Text on Right
          Background: Cool White / Slate Silk (#F2F4F7)
         ===================================================================== */}
      <div className="w-full bg-[#F2F4F7] border-b border-black/[0.06]">
        <div className="max-w-7xl mx-auto py-24 sm:py-32 px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Visual: Floating Overlapping Cards with Concentric Geometry */}
          <motion.div
            initial={{ opacity: 0, x: -35 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={viewportConfig}
            transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 relative flex items-center justify-center min-h-[490px] sm:min-h-[530px]"
          >
            {/* Back Card: Goals list card */}
            <motion.div
              initial={{ opacity: 0, y: 25, rotate: -4 }}
              whileInView={{ opacity: 1, y: 0, rotate: -2 }}
              viewport={viewportConfig}
              whileHover={{ y: -6, rotate: -3 }}
              transition={{ duration: 0.6, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="absolute left-2 sm:left-4 top-6 z-10 w-[240px] sm:w-[275px] bg-[#16171D] border border-white/[0.12] rounded-[24px] p-5 shadow-[0_24px_50px_rgba(0,0,0,0.22),inset_0_1px_0_0_rgba(255,255,255,0.12)] select-none"
            >
              <div className="flex items-center justify-between mb-3 pb-2.5 border-b border-white/[0.08]">
                <div className="flex items-center gap-2">
                  <div className="w-5 h-5 rounded-md bg-[#1D8CF8]/20 border border-[#1D8CF8]/40 flex items-center justify-center">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#1D8CF8]" />
                  </div>
                  <span className="font-heading font-semibold text-xs text-white tracking-tight">
                    Active Goals
                  </span>
                </div>
                <span className="text-[10px] font-mono text-white/50 tabular-nums">
                  {completedGoalsCount}/{goals.length} done
                </span>
              </div>

              {/* Goal Items with SVG Animated Checkmark Draw */}
              <div className="space-y-1.5">
                {goals.map((goal) => (
                  <motion.button
                    key={goal.id}
                    type="button"
                    whileTap={{ scale: 0.97 }}
                    transition={snappySpring}
                    onClick={() => toggleGoal(goal.id)}
                    className="w-full flex items-center gap-2.5 px-2.5 py-2 rounded-xl hover:bg-white/[0.06] transition-colors cursor-pointer text-left group"
                  >
                    {/* Checkbox with SVG PathLength Draw */}
                    <div
                      className={`w-4 h-4 rounded-md border flex items-center justify-center shrink-0 transition-colors duration-150 ${
                        goal.checked
                          ? 'bg-[#1D8CF8] border-[#1D8CF8] shadow-[0_0_8px_rgba(29,140,248,0.4)]'
                          : 'border-white/30 bg-white/[0.04] group-hover:border-white/50'
                      }`}
                    >
                      {goal.checked && (
                        <svg
                          className="w-2.5 h-2.5 text-white"
                          viewBox="0 0 14 14"
                          fill="none"
                        >
                          <motion.path
                            d="M 2.5 7.5 L 5.5 10.5 L 11.5 3.5"
                            stroke="currentColor"
                            strokeWidth="2.4"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            initial={{ pathLength: 0 }}
                            animate={{ pathLength: 1 }}
                            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
                          />
                        </svg>
                      )}
                    </div>

                    <div className="flex-1 min-w-0">
                      <p
                        className={`truncate text-[11px] sm:text-xs font-body transition-colors leading-tight ${
                          goal.checked
                            ? 'text-white/45 line-through decoration-white/30'
                            : 'text-white/90 group-hover:text-white'
                        }`}
                      >
                        {goal.label}
                      </p>
                    </div>

                    <span className="text-[9px] font-mono text-white/30 uppercase tracking-wider group-hover:text-white/50">
                      {goal.category}
                    </span>
                  </motion.button>
                ))}
              </div>

              {/* Bottom Local DB Metadata Pill */}
              <div className="mt-4 pt-2.5 border-t border-white/[0.06] flex items-center justify-between text-[9px] font-mono text-white/40">
                <span>amethyst.sqlite</span>
                <span className="text-emerald-400">● synced local</span>
              </div>
            </motion.div>

            {/* Front Card: Ideas card with Interactive Suggestion Blocks */}
            <motion.div
              initial={{ opacity: 0, y: 35, scale: 0.95 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={viewportConfig}
              whileHover={{ y: -4, scale: 1.01 }}
              transition={{ duration: 0.7, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
              className="relative z-20 ml-auto mr-1 sm:mr-4 w-[295px] sm:w-[345px] bg-[#1C1D24] border border-white/[0.14] rounded-[26px] p-5 sm:p-6 shadow-[0_28px_65px_rgba(0,0,0,0.25),inset_0_1px_0_0_rgba(255,255,255,0.14)] select-none"
            >
              <div className="flex items-center justify-between mb-4 pb-2.5 border-b border-white/[0.08]">
                <div className="flex items-center gap-2">
                  <span className="font-heading font-semibold text-xs sm:text-sm text-white tracking-tight">
                    Proactive Ideas
                  </span>
                  <span className="w-1.5 h-1.5 rounded-full bg-[#D5F278] animate-ping" />
                </div>
                <span className="text-[9px] font-mono text-[#D5F278] bg-[#D5F278]/10 px-2 py-0.5 rounded-full border border-[#D5F278]/25 font-medium tracking-wide">
                  LOCAL INFERENCE
                </span>
              </div>

              <div className="space-y-3">
                {/* Idea 1: Packing List */}
                <motion.div
                  whileTap={{ scale: 0.98 }}
                  onClick={() => setActiveIdeaId('travel')}
                  className={`group/item flex items-start gap-3 p-2.5 rounded-xl border transition-all cursor-pointer ${
                    activeIdeaId === 'travel'
                      ? 'bg-white/[0.08] border-white/20'
                      : 'bg-white/[0.02] border-transparent hover:bg-white/[0.05]'
                  }`}
                >
                  <div className="w-8 h-8 rounded-lg bg-blue-500/15 border border-blue-500/30 flex items-center justify-center text-sm shrink-0 shadow-inner">
                    🧳
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between">
                      <p className="font-heading font-semibold text-xs text-white leading-snug group-hover/item:text-[#D5F278] transition-colors">
                        Stage travel packing lists
                      </p>
                      <span className="text-[8px] font-mono text-white/40 uppercase">Travel</span>
                    </div>
                    <p className="font-body text-[11px] text-white/60 leading-relaxed mt-1">
                      One trip board with weather forecast clothing picks and your flight itinerary.
                    </p>
                  </div>
                </motion.div>

                {/* Idea 2: Tennis Lessons */}
                <motion.div
                  whileTap={{ scale: 0.98 }}
                  onClick={() => setActiveIdeaId('tennis')}
                  className={`group/item flex items-start gap-3 p-2.5 rounded-xl border transition-all cursor-pointer ${
                    activeIdeaId === 'tennis'
                      ? 'bg-white/[0.08] border-[#D5F278]/30 shadow-[0_4px_16px_rgba(213,242,120,0.06)]'
                      : 'bg-white/[0.02] border-transparent hover:bg-white/[0.05]'
                  }`}
                >
                  <div className="w-8 h-8 rounded-lg bg-amber-500/15 border border-amber-500/30 flex items-center justify-center text-sm shrink-0 shadow-inner">
                    🎾
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between">
                      <p className="font-heading font-semibold text-xs text-white leading-snug group-hover/item:text-[#D5F278] transition-colors">
                        Schedule tennis lessons
                      </p>
                      <span className="text-[8px] font-mono text-[#D5F278] uppercase">Recommended</span>
                    </div>
                    <p className="font-body text-[11px] text-white/60 leading-relaxed mt-1">
                      Coach Marcus @ City Park has Saturday 10:00 AM open. Ready to email draft.
                    </p>
                  </div>
                </motion.div>

                {/* Idea 3: Price Drop Money Back */}
                <motion.div
                  whileTap={{ scale: 0.98 }}
                  onClick={() => setActiveIdeaId('finance')}
                  className={`group/item flex items-start gap-3 p-2.5 rounded-xl border transition-all cursor-pointer ${
                    activeIdeaId === 'finance'
                      ? 'bg-white/[0.08] border-white/20'
                      : 'bg-white/[0.02] border-transparent hover:bg-white/[0.05]'
                  }`}
                >
                  <div className="w-8 h-8 rounded-lg bg-emerald-500/15 border border-emerald-500/30 flex items-center justify-center text-sm shrink-0 shadow-inner">
                    💵
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between">
                      <p className="font-heading font-semibold text-xs text-white leading-snug group-hover/item:text-[#D5F278] transition-colors">
                        Price drop protection claim
                      </p>
                      <span className="text-[8px] font-mono text-emerald-400 uppercase">+$42.80</span>
                    </div>
                    <p className="font-body text-[11px] text-white/60 leading-relaxed mt-1">
                      Receipt matched retailer price window. Claim email ready for 1-click dispatch.
                    </p>
                  </div>
                </motion.div>
              </div>
            </motion.div>
          </motion.div>

          {/* Text: Animated Headline + Paragraph on Right */}
          <div className="lg:col-span-6 lg:pl-6">
            <InViewTitle
              as="h2"
              variant="line"
              text="Proactively helps with your goals and suggests ideas"
              lines={['Proactively helps with your', 'goals and suggests ideas']}
              className="font-heading font-medium text-3xl sm:text-4xl md:text-5xl text-[#181F2F] tracking-tight leading-[1.12] mb-6"
            />
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={viewportConfig}
              transition={{ duration: 0.65, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
              className="font-body text-base sm:text-lg text-neutral-600 leading-relaxed max-w-xl"
            >
              Amethyst helps you stay on top of things, takes tasks and projects off your plate, and turns long-term goals into real progress. It learns from conversations, reflects on what matters and gets sharper, coming back with ideas built around what you actually need, ready to act on them under your direction.
            </motion.p>
          </div>
        </div>
      </div>
      </div>

      {/* =====================================================================
          STORY BLOCK 2: Your data is kept secure and private
          Layout: Text on Left, Visual on Right (Local Keychain Enclave)
          Background: Warm White / Ivory Silk (#FAF8F5)
         ===================================================================== */}
      <div className="w-full bg-[#FAF8F5] border-b border-black/[0.06]">
        <div className="max-w-7xl mx-auto py-24 sm:py-32 px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Text: Animated Headline + Paragraph on Left */}
          <div className="lg:col-span-6">
            <InViewTitle
              as="h2"
              variant="line"
              text="Your data is kept secure and private"
              lines={['Your data is kept', 'secure and private']}
              className="font-heading font-medium text-3xl sm:text-4xl md:text-5xl text-[#181F2F] tracking-tight leading-[1.12] mb-6"
            />
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={viewportConfig}
              transition={{ duration: 0.65, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
              className="font-body text-base sm:text-lg text-neutral-600 leading-relaxed max-w-xl"
            >
              Save your logins to a secure credential store Amethyst can’t see, with 1Password integration coming soon. When shopping, a one-time card number is generated at checkout so your real card stays hidden from the merchant and your agent. Eligible purchases are covered by Amethyst's local protection, a first for AI agents, and your conversations are not shared with external ad systems.
            </motion.p>
          </div>

          {/* Visual: Secure Credentials Store Squircle Card on Right */}
          <motion.div
            initial={{ opacity: 0, y: 35, scale: 0.96 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={viewportConfig}
            whileHover={{ y: -4 }}
            transition={{ duration: 0.75, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 flex items-center justify-center"
          >
            <div className="relative w-full max-w-[340px] sm:max-w-[385px] bg-[#181920] border border-white/[0.14] rounded-[32px] p-6 sm:p-8 shadow-[0_28px_60px_rgba(0,0,0,0.24),inset_0_1px_0_0_rgba(255,255,255,0.12)] text-center">
              {/* Hardware Enclave Status Chip */}
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/[0.06] border border-white/10 text-[9px] font-mono uppercase tracking-widest text-white/70 mb-5">
                <Cpu className="w-3 h-3 text-[#1D8CF8]" />
                <span>SECURE ENCLAVE · AES-256</span>
              </div>

              {/* Shield Icon in rounded squircle pill with 3D Bevel */}
              <button
                type="button"
                onClick={() => setVaultUnlocked(!vaultUnlocked)}
                title="Click to toggle lock state"
                className="w-14 h-14 rounded-2xl bg-gradient-to-b from-white/15 to-white/5 border border-white/20 flex items-center justify-center text-white mx-auto mb-3 shadow-[0_4px_12px_rgba(0,0,0,0.2),inset_0_1px_0_0_rgba(255,255,255,0.3)] cursor-pointer hover:border-[#D5F278]/40 transition-colors"
              >
                {vaultUnlocked ? (
                  <Lock className="w-6 h-6 stroke-[2.2] text-[#D5F278]" />
                ) : (
                  <Unlock className="w-6 h-6 stroke-[2.2] text-white/60" />
                )}
              </button>

              {/* Title & Subtitle */}
              <h3 className="font-heading font-medium text-xs sm:text-sm text-white tracking-tight mb-1">
                Local Credential Vault
              </h3>
              <p className="text-[11px] font-body text-white/50 mb-5">
                Encrypted in macOS Keychain · Agent cannot read raw secret
              </p>

              {/* Interactive Form */}
              <form onSubmit={handleSaveCredential} className="space-y-2.5">
                {/* Domain Input */}
                <div className="relative">
                  <div className="absolute left-3.5 top-1/2 -translate-y-1/2 text-white/30 text-xs font-mono">
                    https://
                  </div>
                  <input
                    type="text"
                    value={credDomain}
                    onChange={(e) => setCredDomain(e.target.value)}
                    className="w-full pl-[4.5rem] pr-4 py-2.5 rounded-xl bg-[#23242C] border border-white/[0.08] text-xs text-white placeholder-white/30 focus:outline-none focus:border-[#1D8CF8] font-body transition-colors text-left shadow-inner"
                    placeholder="example.com"
                  />
                </div>

                {/* Email / Username Input */}
                <div>
                  <input
                    type="email"
                    value={credUser}
                    onChange={(e) => setCredUser(e.target.value)}
                    className="w-full px-4 py-2.5 rounded-xl bg-[#23242C] border border-white/[0.08] text-xs text-white placeholder-white/30 focus:outline-none focus:border-[#1D8CF8] font-body transition-colors text-left shadow-inner"
                    placeholder="Email / Username"
                  />
                </div>

                {/* Password Input with Show/Hide Toggle */}
                <div className="relative">
                  <input
                    type={showPass ? 'text' : 'password'}
                    value={credPass}
                    onChange={(e) => setCredPass(e.target.value)}
                    className="w-full pl-4 pr-10 py-2.5 rounded-xl bg-[#23242C] border border-white/[0.08] text-xs text-white placeholder-white/30 focus:outline-none focus:border-[#1D8CF8] font-mono tracking-wider transition-colors text-left shadow-inner"
                    placeholder="Password / Token"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPass(!showPass)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-white/40 hover:text-white transition-colors cursor-pointer"
                  >
                    {showPass ? (
                      <EyeOff className="w-3.5 h-3.5" />
                    ) : (
                      <Eye className="w-3.5 h-3.5" />
                    )}
                  </button>
                </div>

                {/* Primary Enter Button with Emil Kowalski press physics */}
                <motion.button
                  type="submit"
                  whileTap={{ scale: 0.97 }}
                  transition={snappySpring}
                  className="w-full py-3 rounded-xl bg-[#1D8CF8] hover:bg-[#167ad8] text-white font-medium text-xs shadow-[0_4px_14px_rgba(29,140,248,0.35),inset_0_1px_0_0_rgba(255,255,255,0.25)] transition-colors cursor-pointer mt-4 flex items-center justify-center gap-1.5"
                >
                  {credSaved ? (
                    <>
                      <Check className="w-4 h-4 stroke-[3] text-white" />
                      <span>Sealed in Local Keychain</span>
                    </>
                  ) : (
                    <span>Store in Secure Enclave</span>
                  )}
                </motion.button>

                <div className="flex items-center justify-between pt-2 px-1 text-[10px] font-mono text-white/40">
                  <span className="flex items-center gap-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                    Zero Cloud Telemetry
                  </span>
                  <button
                    type="button"
                    onClick={() => {
                      setCredDomain('www.example.com');
                      setCredUser('aadilansari@email.com');
                      setCredPass('SuperSecret987!');
                    }}
                    className="hover:text-white transition-colors cursor-pointer"
                  >
                    Reset
                  </button>
                </div>
              </form>
            </div>
          </motion.div>
        </div>
      </div>
      </div>

      {/* =====================================================================
          STORY BLOCK 3: Stay in control of what your agent does
          Layout: Visual on Left, Text on Right (Deterministic Checkpoint)
          Background: Silky Linen Grey (#EDEDEA)
         ===================================================================== */}
      <div className="w-full bg-[#EDEDEA] border-b border-black/[0.06]">
        <div className="max-w-7xl mx-auto py-24 sm:py-32 px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Visual: Deterministic Permission Checkpoint & Order Card */}
          <motion.div
            initial={{ opacity: 0, x: -35 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={viewportConfig}
            transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 flex flex-col items-center justify-center"
          >
            <div className="w-full max-w-[340px] sm:max-w-[390px] space-y-3">
              {/* Agent Status Pill */}
              <div className="flex items-center justify-between mb-1 px-1">
                <div className="flex items-center gap-2">
                  <div className="w-7 h-7 rounded-full bg-[#EAD7C2] border border-white/20 flex items-center justify-center text-xs shadow-xs text-neutral-800 font-bold">
                    🤖
                  </div>
                  <div>
                    <span className="font-heading font-semibold text-xs text-[#181F2F] block leading-none">
                      Amethyst Personal Agent
                    </span>
                    <span className="text-[10px] font-mono text-neutral-500 flex items-center gap-1 mt-0.5">
                      <span>Deterministic Checkpoint #4082</span>
                    </span>
                  </div>
                </div>

                <span className="text-[9px] font-mono text-amber-700 bg-amber-100 border border-amber-200 px-2 py-0.5 rounded-full font-semibold">
                  Awaiting Input
                </span>
              </div>

              {/* Chat Message Bubble */}
              <motion.div
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={viewportConfig}
                transition={{ duration: 0.5, delay: 0.1 }}
                className="bg-[#181A22] text-white text-xs sm:text-[13px] font-body p-4 rounded-2xl rounded-tl-sm leading-relaxed border border-white/[0.1] shadow-[0_12px_28px_rgba(0,0,0,0.18),inset_0_1px_0_0_rgba(255,255,255,0.08)]"
              >
                Found a verified deal for Luca’s travel stroller — perfect for your trip. The Glide Pro is <span className="font-semibold text-[#D5F278]">$90.00</span> (usually $320). Ready to checkout?
              </motion.div>

              {/* Action Approval Card */}
              <motion.div
                initial={{ opacity: 0, y: 24, scale: 0.98 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={viewportConfig}
                whileHover={{ y: -3 }}
                transition={{ duration: 0.65, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
                className="bg-[#181A22] border border-white/[0.12] rounded-[24px] p-4 sm:p-5 shadow-[0_24px_60px_rgba(0,0,0,0.24),inset_0_1px_0_0_rgba(255,255,255,0.1)] space-y-3.5 select-none"
              >
                {/* Header with Shopping Cart icon & Merchant Trust */}
                <div className="flex items-center justify-between text-xs font-body text-white/90 pb-2 border-b border-white/[0.08]">
                  <div className="flex items-center gap-2">
                    <ShoppingCart className="w-4 h-4 text-[#1D8CF8]" />
                    <span className="font-medium truncate text-xs">
                      Order authorization request
                    </span>
                  </div>
                  <span className="text-[9px] font-mono text-[#D5F278] bg-[#D5F278]/10 px-2 py-0.5 rounded border border-[#D5F278]/20">
                    nova.com · TLS 1.3
                  </span>
                </div>

                {/* HORIZONTAL ICONIC SKELETON: Reserved for Product Screenshot */}
                <HorizontalIconicSkeleton
                  title="Glide Pro Stroller"
                  subtitle="Horizontal iconic skeleton · Product order preview"
                  badge="CHECKPOINT PREVIEW"
                  aspectRatio="aspect-[16/9]"
                >
                  {/* Clean Product Wireframe Preview Inside the Skeleton */}
                  <div className="w-full flex items-center gap-3.5 px-2">
                    <div className="w-14 h-14 rounded-xl bg-black/40 border border-white/10 flex items-center justify-center shrink-0 shadow-xs">
                      <span className="text-2xl">🛒</span>
                    </div>
                    <div className="flex-1 min-w-0 space-y-1">
                      <div className="flex items-center justify-between">
                        <span className="font-heading font-semibold text-xs text-white truncate">
                          Glide Pro Ultra Stroller
                        </span>
                        <span className="text-xs font-mono font-bold text-[#D5F278]">
                          $90.00
                        </span>
                      </div>
                      <div className="flex items-center gap-1.5 text-[10px] text-amber-300">
                        <span>★★★★★</span>
                        <span className="text-white/40 text-[9px]">(324 reviews)</span>
                        <span className="text-white/30">·</span>
                        <span className="text-emerald-400 font-mono text-[9px]">72% OFF</span>
                      </div>
                      <p className="text-[10px] font-mono text-white/40">
                        In stock · Estimated delivery 2 business days
                      </p>
                    </div>
                  </div>
                </HorizontalIconicSkeleton>

                {/* Virtual Single-Use Card Row */}
                <div className="flex items-center justify-between px-3 py-2 rounded-xl bg-black/35 border border-white/[0.06] text-xs font-mono text-white/80">
                  <div className="flex items-center gap-2">
                    <CreditCard className="w-4 h-4 text-[#1D8CF8]" />
                    <span className="text-[11px]">Virtual Card •••• 8841</span>
                  </div>
                  <span className="text-[9px] text-[#D5F278] bg-[#D5F278]/10 px-1.5 py-0.5 rounded border border-[#D5F278]/20">
                    Single-use
                  </span>
                </div>

                {/* Total Row */}
                <div className="flex items-center justify-between text-xs font-body pt-0.5 px-1">
                  <span className="text-white/60">Authorized Total</span>
                  <div className="flex items-center gap-1.5">
                    <span className="line-through text-white/30 text-xs">$320.00</span>
                    <span className="font-mono font-bold text-[#D5F278] text-sm">$90.00</span>
                  </div>
                </div>

                {/* Interactive Action Buttons with Emil Kowalski press physics */}
                <div className="space-y-2 pt-1">
                  <motion.button
                    type="button"
                    whileTap={{ scale: 0.97 }}
                    transition={snappySpring}
                    onClick={() => setApprovalDecision('allow')}
                    className={`w-full py-2.5 rounded-xl text-xs font-semibold cursor-pointer transition-all ${
                      approvalDecision === 'allow'
                        ? 'bg-emerald-600 text-white shadow-[0_4px_14px_rgba(16,185,129,0.35)]'
                        : 'bg-[#1D8CF8] hover:bg-[#167ad8] text-white shadow-[0_4px_14px_rgba(29,140,248,0.35)]'
                    }`}
                  >
                    {approvalDecision === 'allow'
                      ? 'Authorized · Order Dispatched ✓'
                      : 'Allow Action'}
                  </motion.button>

                  <motion.button
                    type="button"
                    whileTap={{ scale: 0.97 }}
                    transition={snappySpring}
                    onClick={() => setApprovalDecision('deny')}
                    className={`w-full py-2.5 rounded-xl text-xs font-semibold cursor-pointer transition-all ${
                      approvalDecision === 'deny'
                        ? 'bg-rose-900/60 text-rose-300 border border-rose-500/40'
                        : 'bg-white/[0.08] hover:bg-white/[0.12] text-white/75 border border-white/[0.06]'
                    }`}
                  >
                    {approvalDecision === 'deny' ? 'Action Rejected ✕' : 'Deny Action'}
                  </motion.button>
                </div>

                {/* Audit trail indicator */}
                <div className="pt-1 flex items-center justify-between text-[9px] font-mono text-white/30">
                  <span>Audit Trail: SHA-256 Checkpoint</span>
                  {approvalDecision && (
                    <button
                      type="button"
                      onClick={() => setApprovalDecision(null)}
                      className="text-[#D5F278] hover:underline cursor-pointer flex items-center gap-1"
                    >
                      <RotateCcw className="w-2.5 h-2.5" />
                      <span>Re-test</span>
                    </button>
                  )}
                </div>
              </motion.div>
            </div>
          </motion.div>

          {/* Text: Animated Headline + Paragraph on Right */}
          <div className="lg:col-span-6 lg:pl-6">
            <InViewTitle
              as="h2"
              variant="line"
              text="Stay in control of what your agent does"
              lines={['Stay in control of what', 'your agent does']}
              className="font-heading font-medium text-3xl sm:text-4xl md:text-5xl text-[#181F2F] tracking-tight leading-[1.12] mb-6"
            />
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={viewportConfig}
              transition={{ duration: 0.65, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
              className="font-body text-base sm:text-lg text-neutral-600 leading-relaxed max-w-xl"
            >
              Approve actions your agent takes on your behalf before they happen, like sending emails and making purchases. See a complete audit trail of everything your agent has done (and what it’s planning to do).
            </motion.p>
          </div>
        </div>
      </div>
      </div>

      {/* =====================================================================
          STORY BLOCK 4: Designed around the way you already communicate
          Layout: Text on Left, Visual on Right (Hardware Mockups)
          Background: Warm Pearl Silk (#F8F6F2)
         ===================================================================== */}
      <div className="w-full bg-[#F8F6F2] border-b border-black/[0.06]">
        <div className="max-w-7xl mx-auto py-24 sm:py-32 px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Text: Animated Headline + Paragraph on Left */}
          <div className="lg:col-span-6">
            <InViewTitle
              as="h2"
              variant="line"
              text="Designed around the way you already communicate"
              lines={['Designed around the way', 'you already communicate']}
              className="font-heading font-medium text-3xl sm:text-4xl md:text-5xl text-[#181F2F] tracking-tight leading-[1.12] mb-6"
            />
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={viewportConfig}
              transition={{ duration: 0.65, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
              className="font-body text-base sm:text-lg text-neutral-600 leading-relaxed max-w-xl"
            >
              Chat with your agent in the same way you message with other people, using the Amethyst app on mobile, Mac, or directly in WhatsApp. There’s no learning curve, just tell Amethyst what you want to get done.
            </motion.p>
          </div>

          {/* Visual: Dual Hardware Overlapping Mockups with Dynamic Island */}
          <motion.div
            initial={{ opacity: 0, x: 35 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={viewportConfig}
            transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 relative flex items-center justify-center min-h-[500px] sm:min-h-[540px]"
          >
            {/* Background Phone Mockup: WhatsApp / macOS Companion View */}
            <motion.div
              initial={{ opacity: 0, rotate: -5, x: -25 }}
              whileInView={{ opacity: 1, rotate: -2, x: 0 }}
              viewport={viewportConfig}
              whileHover={{ rotate: -3, scale: 1.02 }}
              transition={{ duration: 0.7, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="absolute left-3 sm:left-8 top-3 z-10 w-[245px] sm:w-[275px] h-[420px] sm:h-[460px] rounded-[42px] bg-[#EFEFEA] border-4 border-[#22232A] shadow-[0_24px_55px_rgba(0,0,0,0.16)] overflow-hidden p-3.5 flex flex-col justify-between select-none"
            >
              {/* Phone Speaker Pill */}
              <div className="w-16 h-3 rounded-full bg-black/80 mx-auto mb-2" />

              {/* Status Header */}
              <div className="flex items-center justify-between pb-2 border-b border-black/[0.08]">
                <div className="flex items-center gap-1.5">
                  <div className="w-5 h-5 rounded-full bg-emerald-600 flex items-center justify-center text-white text-[9px] font-bold">
                    W
                  </div>
                  <span className="font-heading font-semibold text-[11px] text-[#222]">
                    WhatsApp · Amethyst
                  </span>
                </div>
                <span className="text-[9px] font-mono text-emerald-700 bg-emerald-100 px-1.5 py-0.5 rounded">
                  Connected
                </span>
              </div>

              {/* Companion Stream Content */}
              <div className="space-y-2.5 my-auto">
                <div className="bg-white rounded-2xl p-3 shadow-xs border border-black/[0.05] space-y-1">
                  <div className="flex items-center justify-between text-[9px] font-mono text-black/40">
                    <span>Daemon sync</span>
                    <span>127.0.0.1:4810</span>
                  </div>
                  <p className="font-body text-[11px] text-[#333] leading-snug">
                    Synced with your Mac. Calendar event for soccer game confirmed on iCloud.
                  </p>
                </div>

                {/* Voice memo mock message */}
                <div className="bg-[#D9FDD3] rounded-2xl p-2.5 shadow-xs border border-emerald-600/10 flex items-center gap-2">
                  <div className="w-7 h-7 rounded-full bg-emerald-600 text-white flex items-center justify-center shrink-0">
                    <Play className="w-3 h-3 fill-white ml-0.5" />
                  </div>
                  <div className="flex-1 space-y-1">
                    <div className="h-1.5 bg-emerald-700/30 rounded-full w-4/5" />
                    <div className="flex justify-between text-[8px] font-mono text-emerald-800">
                      <span>0:14 voice memo</span>
                      <span>Delivered</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Bottom Home Indicator */}
              <div className="w-24 h-1 rounded-full bg-black/20 mx-auto" />
            </motion.div>

            {/* Foreground Phone Mockup: Dark Obsidian Native Amethyst Client */}
            <motion.div
              initial={{ opacity: 0, y: 35, scale: 0.96 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={viewportConfig}
              whileHover={{ y: -4, scale: 1.01 }}
              transition={{ duration: 0.7, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
              className="relative z-20 ml-auto mr-1 sm:mr-6 w-[275px] sm:w-[315px] h-[465px] sm:h-[505px] rounded-[44px] bg-[#121318] border-4 border-[#2A2B35] shadow-[0_32px_75px_rgba(0,0,0,0.32),inset_0_1px_0_0_rgba(255,255,255,0.15)] p-4 sm:p-5 flex flex-col justify-between select-none"
            >
              {/* Apple Dynamic Island & Status Bar */}
              <div className="space-y-1.5 pb-2 border-b border-white/[0.08]">
                <div className="flex items-center justify-between text-[10px] font-mono text-white/50 px-1">
                  <span>9:41</span>
                  {/* Dynamic Island */}
                  <div className="w-20 h-4 rounded-full bg-black border border-white/10 flex items-center justify-center">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#1D8CF8] animate-pulse mr-1" />
                    <span className="text-[7.5px] font-mono text-white/80">Amethyst OS</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Wifi className="w-3 h-3" />
                    <Battery className="w-3.5 h-3.5" />
                  </div>
                </div>

                {/* Header title */}
                <div className="flex items-center justify-between pt-1">
                  <div className="flex items-center gap-2">
                    <div className="w-6 h-6 rounded-full bg-[#EAD7C2] flex items-center justify-center text-[10px]">
                      🤖
                    </div>
                    <div>
                      <span className="font-heading font-semibold text-xs text-white block leading-none">
                        Amethyst
                      </span>
                      <span className="text-[9px] font-mono text-emerald-400">active local</span>
                    </div>
                  </div>
                  <span className="w-2 h-2 rounded-full bg-emerald-400" />
                </div>
              </div>

              {/* Chat Stream Area */}
              <div className="space-y-2.5 my-auto overflow-hidden py-1">
                {/* Agent Bubble */}
                <div className="bg-[#1F212B] text-white text-[11px] sm:text-xs font-body p-3 rounded-2xl rounded-tl-sm leading-relaxed border border-white/[0.06] shadow-sm">
                  Filled out the field trip form from your school email — it was due today!
                </div>

                {/* HORIZONTAL ICONIC SKELETON: PDF Form Slip Preview */}
                <HorizontalIconicSkeleton
                  icon={FileText}
                  title="Field trip permission slip"
                  subtitle="Horizontal iconic skeleton · PDF preview"
                  badge="PDF FORM"
                  aspectRatio="aspect-[16/9]"
                >
                  <div className="w-full flex items-center gap-3 px-2">
                    <div className="w-10 h-10 rounded-lg bg-rose-500/20 border border-rose-500/30 flex items-center justify-center text-rose-400 font-mono text-[10px] font-bold shrink-0">
                      PDF
                    </div>
                    <div className="flex-1 space-y-1">
                      <div className="flex items-center justify-between">
                        <span className="font-heading font-medium text-[11px] text-white">
                          Oak Grove Tour Slip
                        </span>
                        <span className="text-[9px] font-mono text-emerald-400">Signed ✓</span>
                      </div>
                      <div className="h-1.5 w-3/4 rounded bg-white/20" />
                      <div className="h-1.5 w-1/2 rounded bg-white/10" />
                    </div>
                  </div>
                </HorizontalIconicSkeleton>

                {/* User Response Messages */}
                {userChatMessages.map((msg) => (
                  <div key={msg.id} className="flex justify-end">
                    <motion.div
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={snappySpring}
                      className="bg-[#1D8CF8] text-white text-[11px] sm:text-xs font-body px-3.5 py-1.5 rounded-2xl rounded-tr-sm flex items-center gap-1.5 shadow-sm"
                    >
                      <span>{msg.text}</span>
                    </motion.div>
                  </div>
                ))}

                {/* Quick Reply Suggestions */}
                {!quickReplyAdded && (
                  <div className="flex justify-end gap-1.5 pt-0.5">
                    <button
                      type="button"
                      onClick={() => handleQuickReply('Send copy to Sarah')}
                      className="text-[9px] font-mono text-[#D5F278] bg-[#D5F278]/10 hover:bg-[#D5F278]/20 px-2 py-0.5 rounded-full border border-[#D5F278]/30 transition-colors cursor-pointer"
                    >
                      + Send copy to Sarah
                    </button>
                  </div>
                )}

                {/* Typing Indicator with Staggered Wave */}
                <div className="flex items-center gap-1 bg-[#1F212B] px-3 py-1.5 rounded-full w-fit border border-white/[0.06]">
                  {[0, 0.2, 0.4].map((delay, i) => (
                    <motion.span
                      key={i}
                      animate={{ y: [0, -3, 0], opacity: [0.35, 1, 0.35] }}
                      transition={{ duration: 1.1, repeat: Infinity, delay }}
                      className="w-1.5 h-1.5 rounded-full bg-white/70"
                    />
                  ))}
                </div>
              </div>

              {/* Chat Input Bar */}
              <div className="pt-2 border-t border-white/[0.08] flex items-center gap-2">
                <div className="flex-1 flex items-center justify-between px-3 py-1.5 rounded-full bg-[#1F212B] border border-white/[0.08] text-xs text-white/40 font-body">
                  <div className="flex items-center gap-1.5">
                    <Plus className="w-3.5 h-3.5" />
                    <span>Send message</span>
                  </div>
                  <Mic className="w-3 h-3 text-white/40" />
                </div>
                <motion.button
                  type="button"
                  whileTap={{ scale: 0.95 }}
                  transition={snappySpring}
                  className="w-8 h-8 rounded-full bg-[#1D8CF8] text-white flex items-center justify-center shadow-md cursor-pointer hover:bg-[#167ad8] transition-colors"
                >
                  <Send className="w-3.5 h-3.5" />
                </motion.button>
              </div>

              {/* Bottom Home Indicator Bar */}
              <div className="w-24 h-1 rounded-full bg-white/20 mx-auto mt-1" />
            </motion.div>
          </motion.div>
        </div>
      </div>
      </div>

      {/* =====================================================================
          STORY BLOCK 5: Shared Computer & Dedicated Browser Sandbox
          Layout: Visual on Left, Text on Right (Interactive Theater Booking)
          Background: Bright Pure White (#FFFFFF)
         ===================================================================== */}
      <div className="w-full bg-white">
        <div className="max-w-7xl mx-auto py-24 sm:py-32 px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Visual: Phone with Browser Sandbox + Popping Popcorn Animation on Left */}
          <motion.div
            initial={{ opacity: 0, x: -35 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={viewportConfig}
            transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 relative flex items-center justify-center"
          >
            {/* Playful Floating Popcorn Particles (Kinetic Physics Animation) */}
            <div className="absolute inset-0 pointer-events-none z-30">
              {[
                { x: '72%', y: '28%', delay: 0.2, rotate: 18 },
                { x: '82%', y: '40%', delay: 0.7, rotate: -24 },
                { x: '68%', y: '52%', delay: 1.3, rotate: 32 },
                { x: '79%', y: '20%', delay: 0.5, rotate: -12 },
              ].map((pos, idx) => (
                <motion.div
                  key={idx}
                  animate={{
                    y: [0, -16, 0],
                    rotate: [pos.rotate, pos.rotate + 14, pos.rotate],
                  }}
                  transition={{
                    duration: 3 + idx * 0.4,
                    repeat: Infinity,
                    ease: 'easeInOut',
                    delay: pos.delay,
                  }}
                  style={{ left: pos.x, top: pos.y }}
                  className="absolute text-xl sm:text-2xl drop-shadow-md select-none"
                >
                  🍿
                </motion.div>
              ))}
            </div>

            {/* Dark Hardware Phone Container with Concentric Geometry */}
            <motion.div
              initial={{ opacity: 0, y: 35, scale: 0.96 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={viewportConfig}
              whileHover={{ y: -4 }}
              transition={{ duration: 0.7, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
              className="relative z-20 w-full max-w-[340px] sm:max-w-[385px] bg-[#121318] border-4 border-[#2A2B35] rounded-[42px] p-5 shadow-[0_32px_75px_rgba(0,0,0,0.32),inset_0_1px_0_0_rgba(255,255,255,0.15)] flex flex-col justify-between select-none"
            >
              {/* Header with VM Status Pill */}
              <div className="flex items-center justify-between pb-3 border-b border-white/[0.08]">
                <div className="flex items-center gap-2">
                  <div className="w-6 h-6 rounded-full bg-[#EAD7C2] flex items-center justify-center text-[10px]">
                    🤖
                  </div>
                  <div>
                    <span className="font-heading font-semibold text-xs text-white block leading-none">
                      Amethyst Cloud VM
                    </span>
                    <span className="text-[9px] font-mono text-emerald-400 mt-0.5 block">
                      Ubuntu 24.04 · Headless Chrome
                    </span>
                  </div>
                </div>

                <span className="text-[9px] font-mono text-[#D5F278] bg-[#D5F278]/10 px-2 py-0.5 rounded border border-[#D5F278]/20">
                  PORT 9222
                </span>
              </div>

              {/* Chat Stream & Browser Runtime Viewport */}
              <div className="space-y-3 my-3">
                {/* Agent Question Bubble */}
                <div className="bg-[#1F212B] text-white text-[11px] sm:text-xs font-body p-3.5 rounded-2xl rounded-tl-sm leading-relaxed border border-white/[0.06]">
                  Tickets just opened for the premiere. 4:30 PM or 7:30 PM. Interested in reserving 2 seats?
                </div>

                {/* User Response Pills */}
                <div className="flex flex-col items-end gap-1.5">
                  <div className="bg-[#1D8CF8] text-white text-[11px] font-body px-3 py-1.5 rounded-full shadow-xs">
                    Yeah, book for 2 · 7:30 PM
                  </div>
                </div>

                {/* BROWSER SANDBOX: Theater Seat Selector Card */}
                <div className="bg-[#191A22] border border-white/[0.1] rounded-[22px] p-3.5 shadow-xl space-y-2.5">
                  <div className="flex items-center justify-between text-[11px] font-mono text-white/80">
                    <div className="flex items-center gap-2">
                      <Globe className="w-3.5 h-3.5 text-[#1D8CF8]" />
                      <span>Live Theater Seat Picker</span>
                    </div>
                    <span className="text-[9px] text-white/40">IMAX Laser 3D</span>
                  </div>

                  {/* HORIZONTAL ICONIC SKELETON: Interactive Seat Grid */}
                  <HorizontalIconicSkeleton
                    icon={Globe}
                    title="IMAX Theater Seat Matrix"
                    subtitle="Interactive browser runtime viewport"
                    badge="BROWSER SANDBOX"
                    aspectRatio="aspect-[16/10]"
                  >
                    <div className="w-full flex flex-col items-center">
                      {/* Curved Screen Banner */}
                      <div className="w-44 h-3 border-t-2 border-[#1D8CF8]/50 rounded-t-full mb-3 flex items-center justify-center relative">
                        <span className="text-[7.5px] font-mono text-[#1D8CF8] uppercase tracking-widest -mt-4 bg-[#181920] px-2">
                          CURVED IMAX SCREEN
                        </span>
                      </div>

                      {/* Seat Rows Matrix */}
                      <div className="grid grid-cols-8 gap-1.5 mb-2.5">
                        {Array.from({ length: 32 }).map((_, sIdx) => {
                          const isSelected = selectedSeats.includes(sIdx);
                          const isOccupied = [3, 4, 11, 12, 19, 27].includes(sIdx);
                          return (
                            <motion.button
                              key={sIdx}
                              type="button"
                              whileTap={{ scale: 0.9 }}
                              transition={snappySpring}
                              onMouseEnter={() => setHoveredSeat(sIdx)}
                              onMouseLeave={() => setHoveredSeat(null)}
                              onClick={() => !isOccupied && toggleSeat(sIdx)}
                              className={`w-3.5 h-3.5 rounded-[4px] transition-all cursor-pointer relative ${
                                isSelected
                                  ? 'bg-[#1D8CF8] shadow-[0_0_10px_#1D8CF8] scale-110'
                                  : isOccupied
                                  ? 'bg-white/10 opacity-25 cursor-not-allowed'
                                  : 'bg-white/25 hover:bg-white/60'
                              }`}
                              title={
                                isSelected
                                  ? `Seat #${sIdx + 1} (Selected)`
                                  : isOccupied
                                  ? 'Occupied'
                                  : `Seat #${sIdx + 1} ($18.50)`
                              }
                            />
                          );
                        })}
                      </div>

                      {/* Seat Legend & Active Hover Tooltip */}
                      <div className="flex items-center justify-between w-full text-[8.5px] font-mono text-white/50 pt-1 px-1">
                        <div className="flex items-center gap-2.5">
                          <span className="flex items-center gap-1">
                            <span className="w-2 h-2 rounded-xs bg-white/25" /> Available
                          </span>
                          <span className="flex items-center gap-1">
                            <span className="w-2 h-2 rounded-xs bg-white/10 opacity-25" /> Taken
                          </span>
                          <span className="flex items-center gap-1 text-[#1D8CF8]">
                            <span className="w-2 h-2 rounded-xs bg-[#1D8CF8]" /> ({selectedSeats.length})
                          </span>
                        </div>
                        {hoveredSeat !== null ? (
                          <span className="text-[#D5F278] font-bold">
                            Seat #{hoveredSeat + 1} ($18.50)
                          </span>
                        ) : (
                          <span className="text-white/30">$18.50/ea</span>
                        )}
                      </div>
                    </div>
                  </HorizontalIconicSkeleton>

                  {/* Booking Trigger Button with Price Counter */}
                  <motion.button
                    type="button"
                    whileTap={{ scale: 0.97 }}
                    transition={snappySpring}
                    onClick={() =>
                      alert(
                        `Amethyst Secure VM booked ${selectedSeats.length} seats ($${(
                          selectedSeats.length * 18.5
                        ).toFixed(2)}) via Headless Chromium.`
                      )
                    }
                    className="w-full py-2.5 rounded-xl bg-[#1D8CF8] hover:bg-[#167ad8] text-white text-xs font-body font-semibold transition-colors cursor-pointer flex items-center justify-center gap-1.5 shadow-[0_4px_14px_rgba(29,140,248,0.35)]"
                  >
                    <span>Confirm {selectedSeats.length} Seats</span>
                    <span className="font-mono text-white/80">
                      (${(selectedSeats.length * 18.5).toFixed(2)})
                    </span>
                  </motion.button>
                </div>
              </div>

              {/* Chat Input Bar */}
              <div className="pt-2 border-t border-white/[0.08] flex items-center justify-between px-2 text-white/50 text-xs">
                <div className="flex items-center gap-1.5 font-body">
                  <Plus className="w-3.5 h-3.5" />
                  <span>Talk to Browser Sandbox</span>
                </div>
                <div className="flex items-center gap-2">
                  <Mic className="w-3.5 h-3.5 text-white/70" />
                  <span className="text-[10px] font-mono">14ms latency</span>
                </div>
              </div>

              {/* Bottom Home Indicator Bar */}
              <div className="w-24 h-1 rounded-full bg-white/20 mx-auto mt-1" />
            </motion.div>
          </motion.div>

          {/* Text: Animated Headline + Paragraph on Right */}
          <div className="lg:col-span-6 lg:pl-6">
            <InViewTitle
              as="h2"
              variant="line"
              text="Every Amethyst user shares their own computer in the cloud with their agent."
              lines={['Every Amethyst user shares their own', 'computer in the cloud with their agent.']}
              className="font-heading font-medium text-3xl sm:text-4xl md:text-5xl text-[#181F2F] tracking-tight leading-[1.12] mb-6"
            />
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={viewportConfig}
              transition={{ duration: 0.65, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
              className="font-body text-base sm:text-lg text-neutral-600 leading-relaxed max-w-xl"
            >
              Amethyst Secure VM is a persistent, isolated Linux computer with a full browser that you and your agent can use to complete tasks, allowing you to intervene at any point. It’s your computer and your browser, with the storage, CPU, and memory to handle real work.
            </motion.p>
          </div>
        </div>
      </div>
      </div>
    </section>
  );
}
