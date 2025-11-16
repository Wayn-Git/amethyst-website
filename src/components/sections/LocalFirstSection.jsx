import { useState } from 'react';
import { motion } from 'motion/react';
import {
  Database,
  KeyRound,
  ShieldAlert,
  ShieldCheck,
  Check,
  X,
  Lock,
} from 'lucide-react';
import { enter, SCROLL_VIEWPORT } from '../../lib/reveal';

export default function LocalFirstSection() {
  const [gateDecision, setGateDecision] = useState('pending'); // 'pending' | 'approved' | 'rejected'
  const [activeQuery, setActiveQuery] = useState(0);

  const sampleQueries = [
    {
      sql: 'SELECT id, role, content FROM turns WHERE session_id = "sess_419" ORDER BY turn_index ASC;',
      result: '8 records returned from ~/.amethyst/store.sqlite · 0.4ms',
    },
    {
      sql: 'SELECT name, permissions, last_invoked FROM tools WHERE is_sandboxed = 1;',
      result: '14 native tools active in zero-network isolation · 0.2ms',
    },
    {
      sql: 'SELECT key_alias, enclave_backed FROM keychain_vault;',
      result: 'Anthropic & OpenAI tokens encrypted with AES-256-GCM · 0.1ms',
    },
  ];

  return (
    <section
      id="local-first"
      className="w-full bg-[#F7F7F5] text-[#181F2F] py-24 sm:py-32 px-4 sm:px-6 lg:px-8 border-t border-black/[0.06] relative"
    >
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={SCROLL_VIEWPORT}
          transition={enter(0.7)}
          className="mb-14 sm:mb-18"
        >
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-black/5 border border-black/10 text-xs font-mono tracking-widest uppercase mb-4 text-[#181F2F]">
            <ShieldCheck className="w-3.5 h-3.5 text-[#873FFF]" />
            <span>SECURITY ARCHITECTURE</span>
          </div>

          <h2 className="font-heading font-medium text-3xl sm:text-4xl md:text-5xl tracking-tight text-[#181F2F] mb-4">
            Local-first
          </h2>

          <p className="font-body text-sm sm:text-base text-neutral-600 max-w-2xl leading-relaxed">
            Your data in SQLite, secrets in the keychain, a gate on every write. Built from day one for developers who refuse to pipe proprietary code through third-party cloud proxies.
          </p>
        </motion.div>

        {/* 3 Pillars Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 mb-12">
          {/* Pillar 1: SQLite */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={SCROLL_VIEWPORT}
            transition={enter(0.75, 0.1)}
            className="p-6 rounded-2xl bg-white border border-black/[0.08] shadow-sm flex flex-col justify-between hover:border-black/20 hover:shadow-md transition-all group"
          >
            <div>
              <div className="w-10 h-10 rounded-xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center mb-5 text-amber-600">
                <Database className="w-5 h-5" />
              </div>
              <h3 className="font-heading font-semibold text-lg text-[#181F2F] mb-2 tracking-tight">
                Your data in SQLite
              </h3>
              <p className="font-body text-xs sm:text-[13px] text-neutral-600 leading-relaxed mb-4">
                Full conversation history, vector embeddings, file indexes, and state machines live in single, inspectable SQLite files on your SSD.
              </p>
            </div>

            <div className="p-3 rounded-xl bg-[#18202F] border border-black/10 font-mono text-[11px] text-white/80 space-y-1">
              <div className="text-[#D5F278]">~/.amethyst/store.sqlite</div>
              <div className="text-[10px] text-white/50">WAL Mode · Strict Enclave</div>
            </div>
          </motion.div>

          {/* Pillar 2: Keychain */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={SCROLL_VIEWPORT}
            transition={enter(0.75, 0.2)}
            className="p-6 rounded-2xl bg-white border border-black/[0.08] shadow-sm flex flex-col justify-between hover:border-black/20 hover:shadow-md transition-all group"
          >
            <div>
              <div className="w-10 h-10 rounded-xl bg-sky-500/10 border border-sky-500/20 flex items-center justify-center mb-5 text-sky-600">
                <KeyRound className="w-5 h-5" />
              </div>
              <h3 className="font-heading font-semibold text-lg text-[#181F2F] mb-2 tracking-tight">
                Secrets in the Keychain
              </h3>
              <p className="font-body text-xs sm:text-[13px] text-neutral-600 leading-relaxed mb-4">
                API keys and database credentials are stored directly in your OS hardware security enclave. Never written to plaintext disk or config files.
              </p>
            </div>

            <div className="p-3 rounded-xl bg-[#18202F] border border-black/10 font-mono text-[11px] text-white/80 space-y-1">
              <div className="text-sky-300">Apple Keychain / Secret Service</div>
              <div className="text-[10px] text-white/50">Hardware Touch ID protected</div>
            </div>
          </motion.div>

          {/* Pillar 3: Gate on Every Write */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={SCROLL_VIEWPORT}
            transition={enter(0.75, 0.3)}
            className="p-6 rounded-2xl bg-white border border-black/[0.08] shadow-sm flex flex-col justify-between hover:border-black/20 hover:shadow-md transition-all group"
          >
            <div>
              <div className="w-10 h-10 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center mb-5 text-emerald-600">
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
              <div className="text-emerald-300">Deterministic Write Gate</div>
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
          className="w-full bg-[#0E1422] border border-white/15 rounded-2xl p-6 sm:p-8 shadow-2xl"
        >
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

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setGateDecision('approved')}
                className={`px-3.5 py-1.5 rounded-xl font-mono text-xs flex items-center gap-1.5 transition-colors cursor-pointer ${
                  gateDecision === 'approved'
                    ? 'bg-emerald-500 text-black font-semibold'
                    : 'bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-300 border border-emerald-500/30'
                }`}
              >
                <Check className="w-3.5 h-3.5" />
                <span>Approve write</span>
              </button>

              <button
                type="button"
                onClick={() => setGateDecision('rejected')}
                className={`px-3.5 py-1.5 rounded-xl font-mono text-xs flex items-center gap-1.5 transition-colors cursor-pointer ${
                  gateDecision === 'rejected'
                    ? 'bg-rose-500 text-white font-semibold'
                    : 'bg-rose-500/10 hover:bg-rose-500/20 text-rose-300 border border-rose-500/30'
                }`}
              >
                <X className="w-3.5 h-3.5" />
                <span>Block action</span>
              </button>

              <button
                type="button"
                onClick={() => setGateDecision('pending')}
                className="px-2.5 py-1.5 rounded-xl font-mono text-xs text-white/40 hover:text-white transition-colors cursor-pointer"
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
                      className={`w-full text-left font-mono text-[10px] p-1.5 rounded transition-colors truncate cursor-pointer ${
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

              <div className="p-2.5 rounded bg-white/5 border border-white/5 font-mono text-[10px] text-emerald-300">
                &gt; {sampleQueries[activeQuery].result}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
