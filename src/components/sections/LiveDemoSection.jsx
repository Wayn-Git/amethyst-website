import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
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
} from 'lucide-react';
import { enter, SCROLL_VIEWPORT } from '../../lib/reveal';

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
        title: 'Wants to change files',
        file: 'Edit src/pace.js',
        machine: 'Runs on MacBook Pro · pace',
        actionLabel: 'Always allowed',
        diff: [
          "-  const year = date.getFullYear();",
          "+  // ISO 8601: Year belongs to the Thursday of the week",
          "+  const targetThursday = new Date(date.valueOf());",
          "+  targetThursday.setDate(date.getDate() - ((date.getDay() + 6) % 7) + 3);",
          "+  const year = targetThursday.getFullYear();",
        ],
      },
      {
        id: 'msg-2',
        sender: 'bot',
        time: 'Today 5:46 pm',
        text: 'Fixed: isoWeek now takes the year from the Thursday of the week, so Dec 30, 2024 is 2025-W01. I added a test for it and all 6 tests pass.',
      },
    ],
  },
  {
    id: 'ship-room',
    name: 'Ship room',
    avatarBg: 'bg-indigo-600',
    avatarText: '🚀',
    previewText: 'Scout: Done a quick pass: only `src/pac...',
    timestamp: '4:15 pm',
    messages: [
      {
        id: 'ship-1',
        sender: 'user',
        time: 'Today 4:02 pm',
        text: 'Verify all staging checks before deploying release v1.4.0.',
      },
      {
        id: 'ship-perm',
        sender: 'system-permission',
        title: 'Wants to run CI suite',
        file: 'Exec pnpm test:e2e --strict',
        machine: 'Runs on MacBook Pro · release-worker',
        actionLabel: 'Always allowed',
        diff: [
          "+ Running 148 unit tests... Passed",
          "+ Verifying HMAC signatures... Passed",
          "+ Checking database migrations... No drift",
        ],
      },
      {
        id: 'ship-2',
        sender: 'bot',
        time: 'Today 4:15 pm',
        text: 'Scout: Done a quick pass: only src/pace.js was updated. Zero regression in e2e tests. Staging container healthy.',
      },
    ],
  },
  {
    id: 'relay',
    name: 'Relay',
    avatarBg: 'bg-rose-600',
    avatarText: '⚡',
    previewText: 'Added `weeklyTotals` to group run dist...',
    timestamp: '2:10 pm',
    messages: [
      {
        id: 'relay-1',
        sender: 'user',
        time: 'Today 2:00 pm',
        text: 'Sync the athlete leaderboard metrics with the new group distances.',
      },
      {
        id: 'relay-perm',
        sender: 'system-permission',
        title: 'Wants to update database',
        file: 'SQL write to metrics.sqlite',
        machine: 'Runs on MacBook Pro · relay',
        actionLabel: 'Always allowed',
        diff: [
          "+ INSERT INTO weekly_totals (runner_id, km, week)",
          "+ VALUES ('usr_99', 42.8, '2025-W01');",
        ],
      },
      {
        id: 'relay-2',
        sender: 'bot',
        time: 'Today 2:10 pm',
        text: 'Added weeklyTotals to group run dist. Synchronized 34 runner nodes across local SQLite cache.',
      },
    ],
  },
  {
    id: 'reviewer',
    name: 'Reviewer',
    avatarBg: 'bg-emerald-600',
    avatarText: '🔍',
    previewText: 'I found no blockers. The ISO week math...',
    timestamp: '11:20 am',
    messages: [
      {
        id: 'rev-1',
        sender: 'user',
        time: 'Today 11:05 am',
        text: 'Review PR #42 for boundary condition edge cases.',
      },
      {
        id: 'rev-2',
        sender: 'bot',
        time: 'Today 11:20 am',
        text: 'I found no blockers. The ISO week math accurately accounts for leap years and boundary dates. Approved with zero comments.',
      },
    ],
  },
  {
    id: 'scout',
    name: 'Scout',
    avatarBg: 'bg-cyan-600',
    avatarText: '🧭',
    previewText: 'I added `weeklyTotals(runs)` to `src/pa...',
    timestamp: '9:45 am',
    messages: [
      {
        id: 'scout-1',
        sender: 'user',
        time: 'Today 9:30 am',
        text: 'Extract all runs from last month and format them as JSON.',
      },
      {
        id: 'scout-2',
        sender: 'bot',
        time: 'Today 9:45 am',
        text: 'I added weeklyTotals(runs) to src/pace.js. Verified parsing of 120 GPX run logs.',
      },
    ],
  },
];

export default function LiveDemoSection() {
  const [activeBotId, setActiveBotId] = useState('pacer');
  const [searchQuery, setSearchQuery] = useState('');
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [inputMessage, setInputMessage] = useState('');
  const [permissionAllowed, setPermissionAllowed] = useState(true);
  const [showDiffDetails, setShowDiffDetails] = useState(false);
  const [customMessages, setCustomMessages] = useState({});

  const activeBot = DEMO_BOTS.find((b) => b.id === activeBotId) || DEMO_BOTS[0];
  const currentMessages = [
    ...activeBot.messages,
    ...(customMessages[activeBotId] || []),
  ];

  const filteredBots = DEMO_BOTS.filter(
    (b) =>
      b.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      b.previewText.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleSendMessage = (e) => {
    e?.preventDefault();
    if (!inputMessage.trim()) return;

    const userText = inputMessage.trim();
    setInputMessage('');

    const newMsg = {
      id: `custom-${Date.now()}`,
      sender: 'user',
      time: 'Just now',
      text: userText,
    };

    setCustomMessages((prev) => ({
      ...prev,
      [activeBotId]: [...(prev[activeBotId] || []), newMsg],
    }));

    // Simulated bot turn
    setTimeout(() => {
      const botResponse = {
        id: `bot-reply-${Date.now()}`,
        sender: 'bot',
        time: 'Just now',
        text: `Understood. Analyzing "${userText}" locally across your workspace tools. Action completed safely.`,
      };
      setCustomMessages((prev) => ({
        ...prev,
        [activeBotId]: [...(prev[activeBotId] || []), botResponse],
      }));
    }, 900);
  };

  return (
    <section
      id="demo"
      className="w-full bg-[#F7F7F5] border-t border-black/[0.06] text-[#181F2F] py-20 sm:py-28 px-4 sm:px-6 lg:px-8 relative overflow-hidden"
    >
      {/* Subtle ambient lighting bloom */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[400px] bg-[#873FFF]/10 blur-[140px] pointer-events-none rounded-full" />
      <div className="absolute bottom-10 right-10 w-[400px] h-[300px] bg-[#D5F278]/5 blur-[120px] pointer-events-none rounded-full" />

      <div className="max-w-6xl mx-auto relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={SCROLL_VIEWPORT}
          transition={enter(0.7)}
          className="text-center mb-10 sm:mb-14 flex flex-col items-center"
        >
          {/* Badge: LIVE DEMO */}
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-black/5 border border-black/10 text-xs font-mono tracking-widest uppercase mb-4 text-[#181F2F]">
            <span className="w-2 h-2 rounded-full bg-[#873FFF] shadow-[0_0_8px_#873FFF] animate-pulse" />
            <span>LIVE DEMO</span>
          </div>

          <h2 className="font-heading font-medium text-3xl sm:text-4xl md:text-5xl tracking-tight text-[#181F2F] mb-4">
            The interface, a real multi-step turn, and the permission prompt.
          </h2>

          <p className="font-body text-sm sm:text-base text-neutral-600 max-w-2xl leading-relaxed">
            The real Amethyst desktop app, running in your browser. Click a bot, open a room, send a message.
          </p>
        </motion.div>

        {/* macOS Desktop Application Window Frame */}
        <motion.div
          initial={{ opacity: 0, scale: 0.98, y: 32 }}
          whileInView={{ opacity: 1, scale: 1, y: 0 }}
          viewport={SCROLL_VIEWPORT}
          transition={enter(0.85, 0.1)}
          className="w-full bg-[#0E131F] rounded-[22px] border border-white/15 shadow-[0_30px_90px_rgba(0,0,0,0.7)] overflow-hidden flex flex-col min-h-[640px]"
        >
          {/* Top Window Bar: Traffic Lights, Status Pill, + Button */}
          <div className="h-11 px-4 bg-[#141A29] border-b border-white/10 flex items-center justify-between select-none">
            {/* Left: macOS Traffic Lights */}
            <div className="flex items-center gap-2">
              <span className="w-3 h-3 rounded-full bg-[#FF5F56] border border-black/20" />
              <span className="w-3 h-3 rounded-full bg-[#FFBD2E] border border-black/20" />
              <span className="w-3 h-3 rounded-full bg-[#27C93F] border border-black/20" />
            </div>

            {/* Center: 1 connected dropdown */}
            <div className="flex items-center gap-1.5 px-3 py-1 rounded-lg bg-white/5 hover:bg-white/10 transition-colors cursor-pointer border border-white/10 text-xs font-mono text-white/80">
              <span className="w-1.5 h-1.5 rounded-full bg-[#27C93F]" />
              <span>1 connected</span>
              <ChevronDown className="w-3.5 h-3.5 opacity-60 ml-0.5" />
            </div>

            {/* Right: + Add Room / Bot */}
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => {
                  const name = prompt('Enter a new room name:', 'Project Sync');
                  if (name) alert(`Created room: ${name}`);
                }}
                className="w-7 h-7 rounded-lg bg-white/5 hover:bg-white/15 transition-colors flex items-center justify-center text-white/80 hover:text-white cursor-pointer"
                title="Create room"
              >
                <Plus className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Window Body: Sidebar + Chat Stage */}
          <div className="flex-1 flex flex-col md:flex-row min-h-[580px]">
            {/* Left Sidebar */}
            <div
              className={`border-r border-white/10 bg-[#101624] flex flex-col transition-all duration-300 ${
                sidebarCollapsed ? 'w-16' : 'w-full md:w-72 lg:w-80'
              }`}
            >
              {/* Search Bar */}
              {!sidebarCollapsed && (
                <div className="p-3 border-b border-white/10">
                  <div className="relative">
                    <Search className="w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2 text-white/40" />
                    <input
                      type="text"
                      placeholder="Search"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="w-full h-8 pl-8 pr-3 rounded-lg bg-white/5 border border-white/10 text-xs text-white placeholder-white/30 focus:outline-none focus:border-[#873FFF]/60 font-body"
                    />
                  </div>
                </div>
              )}

              {/* Bot Channel List */}
              <div className="flex-1 overflow-y-auto p-2 space-y-1">
                {filteredBots.map((bot) => {
                  const isActive = bot.id === activeBotId;
                  return (
                    <button
                      key={bot.id}
                      type="button"
                      onClick={() => setActiveBotId(bot.id)}
                      className={`w-full p-2.5 rounded-xl flex items-center gap-3 transition-colors text-left cursor-pointer ${
                        isActive
                          ? 'bg-[#1C2538] border border-white/15'
                          : 'hover:bg-white/5 border border-transparent'
                      }`}
                    >
                      {/* Avatar */}
                      <div
                        className={`w-9 h-9 rounded-xl flex items-center justify-center text-sm font-semibold shrink-0 ${bot.avatarBg} text-white shadow-sm`}
                      >
                        {bot.avatarText}
                      </div>

                      {/* Details (hidden if collapsed) */}
                      {!sidebarCollapsed && (
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center justify-between mb-0.5">
                            <span
                              className={`font-heading font-medium text-xs tracking-tight ${
                                isActive ? 'text-white' : 'text-white/80'
                              }`}
                            >
                              {bot.name}
                            </span>
                            <span className="font-mono text-[10px] text-white/40">
                              {bot.timestamp}
                            </span>
                          </div>
                          <p className="font-body text-[11px] text-white/50 truncate">
                            {bot.previewText}
                          </p>
                        </div>
                      )}
                    </button>
                  );
                })}
              </div>

              {/* Sidebar Footer: Marketplace & Account */}
              {!sidebarCollapsed && (
                <div className="p-3 border-t border-white/10 space-y-1 text-xs font-mono text-white/60">
                  <button
                    type="button"
                    onClick={() => alert('Amethyst Marketplace: Connect over 400+ native toolkits.')}
                    className="w-full px-2.5 py-1.5 rounded-lg hover:bg-white/5 hover:text-white flex items-center gap-2.5 transition-colors cursor-pointer"
                  >
                    <Store className="w-3.5 h-3.5" />
                    <span>Marketplace</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => alert('Amethyst Account: Local machine verified.')}
                    className="w-full px-2.5 py-1.5 rounded-lg hover:bg-white/5 hover:text-white flex items-center gap-2.5 transition-colors cursor-pointer"
                  >
                    <User className="w-3.5 h-3.5" />
                    <span>Account</span>
                  </button>
                </div>
              )}
            </div>

            {/* Right Chat & Interactive Turn Stage */}
            <div className="flex-1 bg-[#0A0E17] flex flex-col min-h-0">
              {/* Chat Header */}
              <div className="h-12 px-5 border-b border-white/10 flex items-center justify-between bg-[#0E131F]/60">
                <div className="flex items-center gap-2.5">
                  <div
                    className={`w-6 h-6 rounded-lg flex items-center justify-center text-xs ${activeBot.avatarBg} text-white`}
                  >
                    {activeBot.avatarText}
                  </div>
                  <span className="font-heading font-semibold text-sm text-white tracking-tight">
                    {activeBot.name}
                  </span>
                </div>

                <button
                  type="button"
                  onClick={() => setSidebarCollapsed(!sidebarCollapsed)}
                  className="w-7 h-7 rounded-lg hover:bg-white/10 text-white/60 hover:text-white transition-colors flex items-center justify-center cursor-pointer"
                  title="Toggle sidebar"
                >
                  {sidebarCollapsed ? (
                    <ChevronsRight className="w-4 h-4" />
                  ) : (
                    <ChevronsLeft className="w-4 h-4" />
                  )}
                </button>
              </div>

              {/* Messages Feed */}
              <div className="flex-1 p-4 sm:p-6 overflow-y-auto space-y-5">
                {currentMessages.map((msg) => {
                  // User Turn Message
                  if (msg.sender === 'user') {
                    return (
                      <div key={msg.id} className="flex flex-col items-end">
                        <span className="text-[10px] font-mono text-white/40 mb-1">
                          {msg.time}
                        </span>
                        <div className="max-w-md px-4 py-2.5 rounded-2xl rounded-tr-sm bg-[#1C2538] border border-white/15 text-xs sm:text-[13px] font-body text-white leading-relaxed shadow-sm">
                          {msg.text}
                        </div>
                      </div>
                    );
                  }

                  // System Permission Prompt Card ("Wants to change files")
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

                          {/* Permission Status Pill */}
                          <button
                            type="button"
                            onClick={() => setPermissionAllowed(!permissionAllowed)}
                            className={`px-3 py-1 rounded-full text-[11px] font-mono tracking-wider transition-colors cursor-pointer border ${
                              permissionAllowed
                                ? 'bg-[#27C93F]/15 border-[#27C93F]/40 text-[#27C93F]'
                                : 'bg-rose-500/15 border-rose-500/40 text-rose-400'
                            }`}
                          >
                            {permissionAllowed ? 'Always allowed' : 'Blocked'}
                          </button>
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
                            <span>{showDiffDetails ? 'Hide details' : 'Details'}</span>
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

                  // Bot Turn Response Message
                  return (
                    <div key={msg.id} className="flex flex-col items-start">
                      <span className="text-[10px] font-mono text-white/40 mb-1">
                        {msg.time}
                      </span>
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
                  className="w-8 h-8 rounded-full bg-white/5 hover:bg-white/15 text-white/60 hover:text-white transition-colors flex items-center justify-center cursor-pointer shrink-0"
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
                    className="w-full h-10 pl-3.5 pr-20 rounded-xl bg-white/5 border border-white/10 text-xs sm:text-sm text-white placeholder-white/40 focus:outline-none focus:border-[#873FFF]/70 font-body"
                  />

                  <div className="absolute right-2 flex items-center gap-1">
                    <button
                      type="button"
                      onClick={() => alert('Voice mode activated: Listening...')}
                      className="w-7 h-7 rounded-lg hover:bg-white/10 text-white/60 hover:text-white transition-colors flex items-center justify-center cursor-pointer"
                      title="Audio prompt"
                    >
                      <Mic className="w-3.5 h-3.5 text-[#D5F278]" />
                    </button>

                    <button
                      type="submit"
                      disabled={!inputMessage.trim()}
                      className={`w-7 h-7 rounded-lg flex items-center justify-center transition-colors cursor-pointer ${
                        inputMessage.trim()
                          ? 'bg-[#873FFF] text-white hover:bg-[#732FE6]'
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
