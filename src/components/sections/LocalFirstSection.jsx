import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  HardDrive,
  KeyRound,
  ShieldAlert,
  Check,
  X,
  Lock,
} from 'lucide-react';
import { enter, enterAt, SCROLL_VIEWPORT } from '../../lib/reveal';
import StatsCounter from '../ui/StatsCounter';
import BorderBeam from '../ui/BorderBeam';
import AnimatedShinyText from '../ui/AnimatedShinyText';
import CandyButton from '../ui/CandyButton';

export default function LocalFirstSection() {
  const [gateDecision, setGateDecision] = useState('pending');
  const [activeQuery, setActiveQuery] = useState(0);

  const sampleQueries = [
    {
      sql: 'SELECT COUNT(*) FROM messages;',
      result: '1,428 local turns (0 sent to cloud)',
    },
    {
      sql: 'SELECT name FROM sqlite_master WHERE type="table";',
      result: 'conversations, messages, skills, tools, memory_fts',
    },
    {
      sql: 'SELECT path FROM secrets;',
      result: 'apple-keychain://amethyst/anthropic_api_key',
    },
  ];

  return (
    <section
      id="local-first"
      className="w-full bg-[#F7F7F5] text-[#181F2F] py-24 sm:py-32 px-4 sm:px-6 lg:px-8 border-t border-black/[0.06] relative"
    >
      <div className="max-w-6xl mx-auto">
        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={SCROLL_VIEWPORT}
          transition={enter(0.7)}
          className="mb-14 sm:mb-18 text-center max-w-3xl mx-auto"
        >
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/80 border border-black/10 text-xs font-mono tracking-widest uppercase mb-4 shadow-xs">
            <span className="w-2 h-2 rounded-full bg-[#149e61] shadow-[0_0_8px_#149e61]" />
            <AnimatedShinyText className="text-xs uppercase tracking-wider">
              PRIVACY & PERMISSIONS
            </AnimatedShinyText>
          </div>

          <h2 className="font-heading font-medium text-3xl sm:text-5xl tracking-tight text-[#181F2F] mb-4">
            Local-first. Nothing leaves unless you send it.
          </h2>

          <p className="font-body text-base text-neutral-600 leading-relaxed">
            Your conversations, code indexes, and memory graphs remain strictly within your device’s SQLite database.
          </p>
        </motion.div>

        {/* Live Zero-Telemetry Stats Counter Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={SCROLL_VIEWPORT}
            className="p-6 rounded-2xl bg-white border border-black/[0.06] shadow-sm text-center"
          >
            <div className="text-3xl sm:text-4xl font-bold text-[#873FFF] mb-1">
              <StatsCounter value={0} duration={1} suffix=" msgs" />
            </div>
            <p className="font-mono text-xs text-neutral-600 uppercase tracking-wider">
              Sent to Centralized Cloud
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={SCROLL_VIEWPORT}
            transition={{ delay: 0.1 }}
            className="p-6 rounded-2xl bg-white border border-black/[0.06] shadow-sm text-center"
          >
            <div className="text-3xl sm:text-4xl font-bold text-[#149e61] mb-1">
              <StatsCounter value={100} duration={1.5} suffix="%" />
            </div>
            <p className="font-mono text-xs text-neutral-600 uppercase tracking-wider">
              On-Device SQLite Execution
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={SCROLL_VIEWPORT}
            transition={{ delay: 0.2 }}
            className="p-6 rounded-2xl bg-white border border-black/[0.06] shadow-sm text-center"
          >
            <div className="text-3xl sm:text-4xl font-bold text-[#181F2F] mb-1">
              <StatsCounter value={0} duration={1} suffix=" Plaintext Keys" />
            </div>
            <p className="font-mono text-xs text-neutral-600 uppercase tracking-wider">
              OS Keychain Hardware Security
            </p>
          </motion.div>
        </div>

        {/* 3 Core Security Pillars */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={SCROLL_VIEWPORT}
            transition={enter(0.75, 0.1)}
            className="p-6 sm:p-7 rounded-2xl bg-white border border-black/[0.08] shadow-sm flex flex-col justify-between hover:border-[#873FFF]/40 hover:shadow-lg transition-all group"
          >
            <div>
              <div className="w-11 h-11 rounded-xl bg-[#873FFF]/10 border border-[#873FFF]/20 flex items-center justify-center mb-5 text-[#873FFF]">
                <HardDrive className="w-5 h-5" />
              </div>
              <h3 className="font-heading font-semibold text-lg text-[#181F2F] mb-2 tracking-tight">
                Stored in ~/.amethyst
              </h3>
              <p className="font-body text-xs sm:text-[13px] text-neutral-600 leading-relaxed mb-4">
                Full session history, vector databases, and skills live on your SSD. You can tar it, inspect it, or back it up with Time Machine.
              </p>
            </div>

            <div className="p-3 rounded-xl bg-[#18202F] border border-black/10 font-mono text-[11px] text-white/80 space-y-1">
              <div className="text-[#D5F278] font-bold">~/.amethyst/amethyst.db</div>
              <div className="text-[10px] text-white/50">Zero proprietary sync servers</div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={SCROLL_VIEWPORT}
            transition={enter(0.75, 0.2)}
            className="p-6 sm:p-7 rounded-2xl bg-white border border-black/[0.08] shadow-sm flex flex-col justify-between hover:border-[#873FFF]/40 hover:shadow-lg transition-all group"
          >
            <div>
              <div className="w-11 h-11 rounded-xl bg-sky-500/10 border border-sky-500/20 flex items-center justify-center mb-5 text-sky-600">
                <KeyRound className="w-5 h-5" />
              </div>
              <h3 className="font-heading font-semibold text-lg text-[#181F2F] mb-2 tracking-tight">
                Keys stay in your OS Keychain
              </h3>
              <p className="font-body text-xs sm:text-[13px] text-neutral-600 leading-relaxed mb-4">
                API keys and database credentials are stored directly in your OS hardware security enclave. Never written to plaintext disk or config files.
              </p>
            </div>

            <div className="p-3 rounded-xl bg-[#18202F] border border-black/10 font-mono text-[11px] text-white/80 space-y-1">
              <div className="text-sky-300 font-bold">Hardware Security Enclave</div>
              <div className="text-[10px] text-white/50">Biometric Touch ID protected</div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={SCROLL_VIEWPORT}
            transition={enter(0.75, 0.3)}
            className="p-6 sm:p-7 rounded-2xl bg-white border border-black/[0.08] shadow-sm flex flex-col justify-between hover:border-[#873FFF]/40 hover:shadow-lg transition-all group"
          >
            <div>
              <div className="w-11 h-11 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center mb-5 text-emerald-600">
                <ShieldAlert className="w-5 h-5" />
              </div>
              <h3 className="font-heading font-semibold text-lg text-[#181F2F] mb-2 tracking-tight">
                A gate on every write
              </h3>
              <p className="font-body text-xs sm:text-[13px] text-neutral-600 leading-relaxed mb-4">
                Read-only analysis happens instantaneously. Every file modification, git commit, or command execution pauses for your explicit confirmation.
              </p>
            </div>

            <div className="p-3 rounded-xl bg-[#18202F] border border-black/10 font-mono text-[11px] text-white/80 space-y-1">
              <div className="text-emerald-300 font-bold">Deterministic Write Gate</div>
              <div className="text-[10px] text-white/50">Zero unauthorized mutations</div>
            </div>
          </motion.div>
        </div>

        {/* Interactive Permission Gate Simulation Showcase */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={SCROLL_VIEWPORT}
          transition={enter(0.8, 0.2)}
          className="relative w-full bg-[#0E1422] border border-white/15 rounded-2xl p-6 sm:p-8 shadow-2xl overflow-hidden"
        >
          {/* BorderBeam decoration */}
          <BorderBeam size={80} duration={8} colorFrom="#149e61" colorTo="#873FFF" />

          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 mb-6 pb-6 border-b border-white/10">
            <div>
              <div className="flex items-center gap-2 mb-1">
                <Lock className="w-4 h-4 text-[#D5F278]" />
                <h4 className="font-heading font-semibold text-base text-white tracking-tight">
                  Live Permission Simulation
                </h4>
              </div>
              <p className="font-body text-xs text-white/60">
                Experience how Amethyst halts sensitive actions until you grant approval
              </p>
            </div>

            <div className="flex items-center gap-3">
              <CandyButton
                type="button"
                variant="lime"
                onClick={() => setGateDecision('approved')}
                className="!px-4 !py-1.5 !text-[11px]"
              >
                <Check className="w-3.5 h-3.5" />
                <span>Approve write</span>
              </CandyButton>

              <CandyButton
                type="button"
                variant="dark"
                onClick={() => setGateDecision('rejected')}
                className="!px-4 !py-1.5 !text-[11px]"
              >
                <X className="w-3.5 h-3.5" />
                <span>Block action</span>
              </CandyButton>

              <button
                type="button"
                onClick={() => setGateDecision('pending')}
                className="px-3 py-1.5 rounded-full font-mono text-xs text-white/40 hover:text-white transition-colors cursor-pointer"
              >
                Reset
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
            {/* Left Prompt Simulation Card */}
            <div className="lg:col-span-7 bg-[#141B2D] border border-white/15 rounded-xl p-4 sm:p-5 font-mono text-xs">
              <div className="flex items-center justify-between text-white/40 text-[11px] mb-3">
                <span>AMETHYST_INTERCEPTOR::GATE_REQUEST</span>
                <span>PID: 88204</span>
              </div>
              <div className="text-white mb-2">
                Action: <span className="text-[#D5F278]">MUTATE_FILE</span>
              </div>
              <div className="text-white/80 mb-2">
                Path: <span className="text-white">src/config/database.ts</span>
              </div>
              <div className="bg-black/50 p-2.5 rounded-lg text-[11px] text-white/80 space-y-0.5 mb-3">
                <div className="text-rose-400">- pool_size: 5</div>
                <div className="text-emerald-400">+ pool_size: 20 // Scaled for batch ingest</div>
              </div>
              <div className="text-[11px] text-white/50 flex items-center gap-2">
                <span>Status:</span>
                {gateDecision === 'pending' && (
                  <span className="text-amber-400 animate-pulse">Awaiting user confirmation...</span>
                )}
                {gateDecision === 'approved' && (
                  <span className="text-emerald-400">Granted · Applied cleanly to disk</span>
                )}
                {gateDecision === 'rejected' && (
                  <span className="text-rose-400">Rejected · File left untouched</span>
                )}
              </div>
            </div>

            {/* Right SQLite Query Explorer */}
            <div className="lg:col-span-5 bg-black/50 border border-white/10 rounded-xl p-4 sm:p-5 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="font-mono text-[10px] uppercase tracking-wider text-white/50">
                    Local SQLite Inspector
                  </span>
                  <span className="w-2 h-2 rounded-full bg-[#D5F278]" />
                </div>
                <div className="space-y-1 mb-3">
                  {sampleQueries.map((q, idx) => (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => setActiveQuery(idx)}
                      className={`w-full text-left font-mono text-[10px] p-2 rounded-lg transition-colors truncate cursor-pointer ${
                        activeQuery === idx
                          ? 'bg-white/15 text-white'
                          : 'text-white/40 hover:text-white/70'
                      }`}
                    >
                      {q.sql}
                    </button>
                  ))}
                </div>
              </div>

              <div className="p-3 rounded-lg bg-white/5 border border-white/5 font-mono text-[10px] text-emerald-300">
                &gt; {sampleQueries[activeQuery].result}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
