import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Search,
  Plus,
  ChevronDown,
  ChevronRight,
  ChevronsLeft,
  ChevronsRight,
  Store,
  User,
  Mic,
  Send,
  ShieldAlert,
  FileCode,
  Laptop,
  CheckCircle2,
  Terminal,
  Sparkles,
} from 'lucide-react';
import { enter, SCROLL_VIEWPORT } from '../../lib/reveal';
import BorderBeam from '../ui/BorderBeam';
import AnimatedShinyText from '../ui/AnimatedShinyText';
import CandyButton from '../ui/CandyButton';

const DEMO_BOTS = [
  {
    id: 'pacer',
    name: 'Pacer',
    avatarBg: 'bg-amber-600',
    avatarText: '🏎️',
    previewText: 'Fixed: `isoWeek` now takes the year fro...',
    timestamp: '5:46 pm',
    messages: [
      {
        id: 'msg-1',
        sender: 'user',
        time: 'Today 5:30 pm',
        text: 'Fix the isoWeek New Year bug you mentioned.',
      },
      {
        id: 'msg-permission',
        sender: 'system-permission',
        title: 'Wants to modify source code',
        file: 'Edit src/pace.js',
        machine: 'Runs on MacBook Pro · pace',
        actionLabel: 'Always allowed',
        diff: [
          "-  const year = date.getFullYear();",
          "+  // ISO 8601: Year belongs to the Thursday of the week",
          "+  const target = new Date(date.valueOf());",
          "+  const dayNr = (date.getDay() + 6) % 7;",
          "+  target.setDate(target.getDate() - dayNr + 3);",
          "+  const year = target.getFullYear();",
        ],
      },
      {
        id: 'msg-2',
        sender: 'bot',
        time: '5:46 pm',
        text: 'Fixed: `isoWeek` now takes the year from the Thursday of that week (ISO 8601 standard), so Dec 30/31 and Jan 1/2 never split across year boundaries. Tests added for 2024–2027 transitions; all 44 unit tests pass.',
      },
    ],
  },
  {
    id: 'deep-researcher',
    name: 'Researcher',
    avatarBg: 'bg-indigo-600',
    avatarText: '🔬',
    previewText: 'Synthesized 18 sources on local LLM runtimes...',
    timestamp: '3:12 pm',
    messages: [
      {
        id: 'r-1',
        sender: 'user',
        time: 'Today 3:00 pm',
        text: 'Compare token throughput and VRAM footprint for Ollama vs vLLM on Apple Silicon.',
      },
      {
        id: 'r-2',
        sender: 'bot',
        time: '3:12 pm',
        text: 'Extracted unified memory benchmarks across 18 publications: vLLM delivers 2.8x higher batch throughput via PagedAttention, while Ollama maintains 40% lower idle resident memory for single-user desktop workflows.',
      },
    ],
  },
  {
    id: 'connector-ops',
    name: 'Integrator',
    avatarBg: 'bg-emerald-600',
    avatarText: '🔌',
    previewText: 'Synced GitHub PRs and Linear project milestones...',
    timestamp: 'Yesterday',
    messages: [
      {
        id: 'c-1',
        sender: 'user',
        time: 'Yesterday',
        text: 'Sync unmerged PRs in amethyst repo with open roadmap issues in Linear.',
      },
      {
        id: 'c-2',
        sender: 'bot',
        time: 'Yesterday',
        text: 'Connected via Composio MCP: 4 PRs cross-referenced with Linear issues #AM-42, #AM-48, #AM-51. Auto-tagged PR status and updated reviewer assignments.',
      },
    ],
  },
];

export default function LiveDemoSection() {
  const [activeBotId, setActiveBotId] = useState('pacer');
  const [permissionAllowed, setPermissionAllowed] = useState(true);
  const [showDiffDetails, setShowDiffDetails] = useState(true);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [inputMessage, setInputMessage] = useState('');
  const [extraMessages, setExtraMessages] = useState({});

  const activeBot = DEMO_BOTS.find((b) => b.id === activeBotId) || DEMO_BOTS[0];
  const currentMessages = [
    ...activeBot.messages,
    ...(extraMessages[activeBotId] || []),
  ];

  const handleSendMessage = (e) => {
    e.preventDefault();
    if (!inputMessage.trim()) return;

    const newMsg = {
      id: `usr-${Date.now()}`,
      sender: 'user',
      time: 'Just now',
      text: inputMessage,
    };

    const replyMsg = {
      id: `bot-${Date.now() + 1}`,
      sender: 'bot',
      time: 'Just now',
      text: `Autonomous step completed for: "${inputMessage}". Analyzed codebase and executed sandboxed tools.`,
    };

    setExtraMessages((prev) => ({
      ...prev,
      [activeBotId]: [...(prev[activeBotId] || []), newMsg, replyMsg],
    }));

    setInputMessage('');
  };

  return (
    <section
      id="livedemo"
      className="w-full bg-[#EDEDEA] text-[#181F2F] py-24 sm:py-32 px-4 sm:px-6 lg:px-8 border-t border-black/[0.06] relative overflow-hidden"
    >
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <motion.div
            variants={enter}
            initial="hidden"
            whileInView="visible"
            viewport={SCROLL_VIEWPORT}
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/80 border border-black/[0.08] text-xs font-mono mb-4 shadow-xs"
          >
            <span className="w-2 h-2 rounded-full bg-[#149e61] animate-pulse" />
            <AnimatedShinyText className="text-xs uppercase tracking-wider">
              Live Workspace Engine
            </AnimatedShinyText>
          </motion.div>

          <motion.h2
            variants={enter}
            initial="hidden"
            whileInView="visible"
            viewport={SCROLL_VIEWPORT}
            className="font-heading text-3xl sm:text-5xl font-medium tracking-tight text-[#181F2F] mb-4"
          >
            See how Amethyst thinks, acts, and asks.
          </motion.h2>

          <motion.p
            variants={enter}
            initial="hidden"
            whileInView="visible"
            viewport={SCROLL_VIEWPORT}
            className="font-body text-base sm:text-lg text-neutral-600 leading-relaxed"
          >
            Every mutating command, disk modification, or API invocation runs through a
            deterministic permission checkpoint. Nothing modifies your files without your explicit permission.
          </motion.p>
        </div>

        {/* Interactive Workspace Window */}
        <motion.div
          variants={enter}
          initial="hidden"
          whileInView="visible"
          viewport={SCROLL_VIEWPORT}
          className="relative max-w-5xl mx-auto rounded-2xl bg-[#0E131F] border border-white/10 shadow-[0_24px_80px_-16px_rgba(0,0,0,0.5)] overflow-hidden text-white"
        >
          {/* BorderBeam Animated Border Gradient */}
          <BorderBeam
            size={90}
            duration={7}
            colorFrom="#873FFF"
            colorTo="#D5F278"
            borderWidth={1.5}
          />

          {/* Window Title Bar */}
          <div className="h-11 px-4 bg-[#141A28] border-b border-white/10 flex items-center justify-between select-none">
            <div className="flex items-center gap-2">
              <span className="w-3 h-3 rounded-full bg-[#FF5F56]/90 inline-block shadow-xs" />
              <span className="w-3 h-3 rounded-full bg-[#FFBD2E]/90 inline-block shadow-xs" />
              <span className="w-3 h-3 rounded-full bg-[#27C93F]/90 inline-block shadow-xs" />
              <span className="ml-3 font-mono text-xs text-white/40 hidden sm:inline flex items-center gap-1.5">
                <Terminal className="w-3 h-3 text-[#873FFF]" />
                amethyst desktop · active session
              </span>
            </div>

            <div className="flex items-center gap-3">
              <span className="font-mono text-[11px] text-white/50 bg-white/5 px-2.5 py-0.5 rounded-full border border-white/10">
                localhost:8001
              </span>
              <button
                type="button"
                onClick={() => setSidebarCollapsed(!sidebarCollapsed)}
                className="text-white/60 hover:text-white transition-colors cursor-pointer p-1"
                title={sidebarCollapsed ? 'Expand bots sidebar' : 'Collapse bots sidebar'}
              >
                {sidebarCollapsed ? (
                  <ChevronsRight className="w-4 h-4" />
                ) : (
                  <ChevronsLeft className="w-4 h-4" />
                )}
              </button>
            </div>
          </div>

          {/* Workspace Body */}
          <div className="flex flex-col md:flex-row h-[560px] relative">
            {/* Left Sidebar: Bots List */}
            <div
              className={`border-b md:border-b-0 md:border-r border-white/10 bg-[#101624] transition-all duration-300 flex flex-col shrink-0 ${
                sidebarCollapsed ? 'md:w-16 w-full' : 'md:w-64 w-full'
              }`}
            >
              <div className="p-3 border-b border-white/10 flex items-center justify-between">
                {!sidebarCollapsed && (
                  <span className="font-heading font-semibold text-xs text-white/70 uppercase tracking-wider">
                    Running Agents
                  </span>
                )}
                <span className="px-2 py-0.5 rounded-full bg-[#149e61]/20 text-[#27C93F] font-mono text-[10px]">
                  {DEMO_BOTS.length} active
                </span>
              </div>

              {/* Bot Item Buttons */}
              <div className="flex-1 overflow-y-auto p-2 space-y-1">
                {DEMO_BOTS.map((bot) => {
                  const isSelected = bot.id === activeBotId;
                  return (
                    <button
                      key={bot.id}
                      type="button"
                      onClick={() => setActiveBotId(bot.id)}
                      className={`w-full flex items-center gap-3 p-2.5 rounded-xl transition-all cursor-pointer text-left ${
                        isSelected
                          ? 'bg-white/10 text-white shadow-xs border border-white/10'
                          : 'hover:bg-white/5 text-white/60 hover:text-white border border-transparent'
                      }`}
                    >
                      <span className="w-8 h-8 rounded-lg flex items-center justify-center text-sm shrink-0 bg-white/5 border border-white/10">
                        {bot.avatarText}
                      </span>
                      {!sidebarCollapsed && (
                        <div className="min-w-0 flex-1">
                          <div className="flex items-center justify-between text-xs">
                            <span className="font-heading font-medium text-white truncate">{bot.name}</span>
                            <span className="text-[10px] font-mono text-white/40">{bot.timestamp}</span>
                          </div>
                          <p className="text-[11px] text-white/40 truncate mt-0.5 font-body">
                            {bot.previewText}
                          </p>
                        </div>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Right Pane: Conversation & Permission Card */}
            <div className="flex-1 flex flex-col bg-[#0E131F]/90 overflow-hidden">
              {/* Agent Conversation Header */}
              <div className="h-12 px-5 border-b border-white/10 flex items-center justify-between bg-[#101624]">
                <div className="flex items-center gap-2.5">
                  <span className="w-6 h-6 rounded-md flex items-center justify-center text-xs bg-white/10">
                    {activeBot.avatarText}
                  </span>
                  <span className="font-heading font-medium text-sm text-white">
                    {activeBot.name}
                  </span>
                  <span className="w-1.5 h-1.5 rounded-full bg-[#149e61]" />
                  <span className="text-[11px] font-mono text-white/40">ready</span>
                </div>

                <div className="flex items-center gap-2">
                  <span className="text-[11px] font-mono text-white/40">Sandboxed Runtime</span>
                </div>
              </div>

              {/* Chat Stream */}
              <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-4 font-body">
                {currentMessages.map((msg) => {
                  if (msg.sender === 'user') {
                    return (
                      <div key={msg.id} className="flex flex-col items-end">
                        <span className="text-[10px] font-mono text-white/40 mb-1">{msg.time}</span>
                        <div className="max-w-lg px-4 py-2.5 rounded-2xl rounded-tr-sm bg-[#873FFF] text-white text-xs sm:text-[13px] leading-relaxed shadow-sm">
                          {msg.text}
                        </div>
                      </div>
                    );
                  }

                  if (msg.sender === 'system-permission') {
                    return (
                      <div
                        key={msg.id}
                        className="my-3 max-w-lg mx-auto w-full bg-[#141A28] border border-white/15 rounded-2xl p-4 shadow-lg text-white"
                      >
                        <div className="flex items-start justify-between gap-3 mb-2">
                          <div>
                            <div className="flex items-center gap-2 mb-1">
                              <ShieldAlert className="w-4 h-4 text-[#D5F278]" />
                              <h4 className="font-heading font-semibold text-xs sm:text-sm tracking-tight text-white">
                                {msg.title}
                              </h4>
                            </div>
                            <div className="flex items-center gap-1.5 font-mono text-[11px] text-white/80">
                              <FileCode className="w-3.5 h-3.5 text-[#873FFF]" />
                              <span>{msg.file}</span>
                            </div>
                          </div>

                          {/* Upgraded Tactile CandyButton Toggle */}
                          <CandyButton
                            type="button"
                            variant={permissionAllowed ? 'lime' : 'dark'}
                            onClick={() => setPermissionAllowed(!permissionAllowed)}
                            className="!px-3.5 !py-1 !text-[10px]"
                          >
                            {permissionAllowed ? 'Allowed' : 'Blocked'}
                          </CandyButton>
                        </div>

                        <div className="flex items-center justify-between text-[11px] font-mono text-white/50 pt-2 border-t border-white/10">
                          <span className="flex items-center gap-1">
                            <Laptop className="w-3 h-3" />
                            {msg.machine}
                          </span>

                          <button
                            type="button"
                            onClick={() => setShowDiffDetails(!showDiffDetails)}
                            className="flex items-center gap-1 text-[#D5F278] hover:underline cursor-pointer"
                          >
                            <span>{showDiffDetails ? 'Hide diff' : 'Review diff'}</span>
                            <ChevronRight
                              className={`w-3 h-3 transition-transform ${
                                showDiffDetails ? 'rotate-90' : ''
                              }`}
                            />
                          </button>
                        </div>

                        {/* Expandable Code Diff */}
                        <AnimatePresence>
                          {showDiffDetails && (
                            <motion.div
                              initial={{ opacity: 0, height: 0 }}
                              animate={{ opacity: 1, height: 'auto' }}
                              exit={{ opacity: 0, height: 0 }}
                              className="mt-3 pt-3 border-t border-white/10 overflow-hidden"
                            >
                              <div className="bg-black/60 rounded-lg p-2.5 font-mono text-[10px] text-white/90 space-y-0.5">
                                {msg.diff.map((line, lIdx) => (
                                  <div
                                    key={lIdx}
                                    className={`${
                                      line.startsWith('+')
                                        ? 'text-emerald-400'
                                        : line.startsWith('-')
                                        ? 'text-rose-400'
                                        : 'text-white/60'
                                    }`}
                                  >
                                    {line}
                                  </div>
                                ))}
                              </div>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>
                    );
                  }

                  return (
                    <div key={msg.id} className="flex flex-col items-start">
                      <span className="text-[10px] font-mono text-white/40 mb-1">{msg.time}</span>
                      <div className="max-w-lg px-4 py-3 rounded-2xl rounded-tl-sm bg-[#131926] border border-white/15 text-xs sm:text-[13px] font-body text-white/90 leading-relaxed shadow-sm">
                        <div className="flex items-center gap-1.5 text-[#D5F278] text-[11px] font-mono mb-1">
                          <CheckCircle2 className="w-3.5 h-3.5" />
                          <span>Turn completed</span>
                        </div>
                        {msg.text}
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Chat Input Bar */}
              <form
                onSubmit={handleSendMessage}
                className="p-3 sm:p-4 bg-[#0E131F]/90 border-t border-white/10 flex items-center gap-2"
              >
                <button
                  type="button"
                  onClick={() => alert('Attachments: Select files from local filesystem')}
                  className="w-9 h-9 rounded-full bg-white/5 hover:bg-white/15 text-white/60 hover:text-white transition-colors flex items-center justify-center cursor-pointer shrink-0"
                  title="Add files"
                >
                  <Plus className="w-4 h-4" />
                </button>

                <div className="flex-1 relative flex items-center">
                  <input
                    type="text"
                    value={inputMessage}
                    onChange={(e) => setInputMessage(e.target.value)}
                    placeholder={`Ask ${activeBot.name}...`}
                    className="w-full h-11 pl-4 pr-24 rounded-full bg-white/5 border border-white/15 text-xs sm:text-sm text-white placeholder-white/40 focus:outline-none focus:border-[#873FFF]/80 font-body transition-colors"
                  />

                  <div className="absolute right-2 flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => alert('Voice prompt mode: Ready')}
                      className="w-7 h-7 rounded-full hover:bg-white/10 text-white/60 hover:text-white transition-colors flex items-center justify-center cursor-pointer"
                      title="Audio prompt"
                    >
                      <Mic className="w-3.5 h-3.5 text-[#D5F278]" />
                    </button>

                    <button
                      type="submit"
                      disabled={!inputMessage.trim()}
                      className={`w-7 h-7 rounded-full flex items-center justify-center transition-all cursor-pointer ${
                        inputMessage.trim()
                          ? 'bg-[#873FFF] text-white hover:bg-[#732FE6] shadow-[0_0_12px_rgba(135,63,255,0.7)]'
                          : 'bg-white/5 text-white/30'
                      }`}
                      title="Send turn"
                    >
                      <Send className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </form>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
