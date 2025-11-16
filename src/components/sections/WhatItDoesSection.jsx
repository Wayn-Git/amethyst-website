import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  RotateCcw,
  BookOpen,
  Link2,
  Sparkles,
  Sun,
  Database,
  CheckCircle2,
} from 'lucide-react';
import { enter, enterAt, SCROLL_VIEWPORT } from '../../lib/reveal';
import MorphText from '../ui/MorphText';
import AnimatedShinyText from '../ui/AnimatedShinyText';

const CAPABILITIES = [
  {
    id: 'agent-loop',
    title: 'Agent Loop',
    badge: 'Core Engine',
    description: 'The autonomous plan-act-verify heartbeat that executes complex multi-step refactors without losing context.',
    icon: RotateCcw,
    accent: '#873FFF',
    details: [
      'Chain-of-thought verification at each execution boundary',
      'Automatic self-healing when compiler or test errors arise',
      'Deterministic rollback checkpoints if an action fails',
    ],
  },
  {
    id: 'library',
    title: 'Tool Library',
    badge: '40+ Built-ins',
    description: 'Sandboxed native capabilities for filesystem manipulation, shell executions, browser automation, and AST code refactors.',
    icon: BookOpen,
    accent: '#D5F278',
    details: [
      'AST-aware syntax search & structural codemods',
      'Headless Chromium sandbox with full DOM accessibility tree',
      'Air-gapped subprocess runner with strict timeout gates',
    ],
  },
  {
    id: 'connectors',
    title: 'Connectors',
    badge: 'Zero-Proxy Sync',
    description: 'Direct local connectors to GitHub, Slack, Notion, Google Workspace, PostgreSQL, and Linear with end-to-end encryption.',
    icon: Link2,
    accent: '#38BDF8',
    details: [
      'Direct client-to-API credentials managed via OS Keychain',
      'Zero intermediary relays or cloud middleware telemetry',
      'Real-time webhook ingestion normalized into single event stream',
    ],
  },
  {
    id: 'skills',
    title: 'Skills & Rules',
    badge: 'Extensible',
    description: 'Hot-reloading markdown instruction files that teach agents your exact repository protocols, conventions, and style guides.',
    icon: Sparkles,
    accent: '#F43F5E',
    details: [
      'Auto-discovered from .agents/skills/ in your workspace',
      'Scoped execution prompts with reproducible test recipes',
      'Instant hot-swap during active conversation turns',
    ],
  },
  {
    id: 'daily-briefing',
    title: 'Daily Briefing',
    badge: 'Proactive Intel',
    description: 'Automated morning synthesis summarizing overnight commits, pull request discussions, test suites, and priority schedule items.',
    icon: Sun,
    accent: '#F59E0B',
    details: [
      'Synthesizes cross-repository activity before your morning starts',
      'Flags blocking dependencies and unreviewed security diffs',
      'Presents structured high-leverage action items',
    ],
  },
  {
    id: 'memory',
    title: 'Episodic Memory',
    badge: 'Local-First SQLite',
    description: 'Semantic vector search paired with structural knowledge graphs to recall context, decisions, and past discussions from months ago.',
    icon: Database,
    accent: '#10B981',
    details: [
      'Locally embedded via on-device embedding models',
      'Indexed directly into SQLite FTS5 + sqlite-vec tables',
      'Maintains context continuity without bloating token windows',
    ],
  },
];

export default function WhatItDoesSection() {
  const [selectedCap, setSelectedCap] = useState(CAPABILITIES[0].id);

  return (
    <section
      id="what-it-does"
      className="w-full bg-[#EDEDEA] text-[#181F2F] py-24 sm:py-32 px-4 sm:px-6 lg:px-8 border-t border-black/[0.06] relative"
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
            <span className="w-2 h-2 rounded-full bg-[#873FFF] shadow-[0_0_8px_#873FFF]" />
            <AnimatedShinyText className="text-xs uppercase tracking-wider">
              CAPABILITIES ARCHITECTURE
            </AnimatedShinyText>
          </div>

          <h2 className="font-heading font-medium text-3xl sm:text-5xl tracking-tight text-[#181F2F] mb-4">
            Engineered for <MorphText words={['AUTONOMOUS CODING', 'LOCAL PRIVACY', 'DEEP RESEARCH', 'MCP CONNECTIVITY']} className="inline-flex ml-2" />
          </h2>

          <p className="font-body text-base text-neutral-600 leading-relaxed">
            Everything an engineer needs to turn terminal CLIs and local files into an autonomous pair programming powerhouse.
          </p>
        </motion.div>

        {/* 6 Capabilities Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {CAPABILITIES.map((cap, idx) => {
            const Icon = cap.icon;
            const isSelected = selectedCap === cap.id;

            return (
              <motion.div
                key={cap.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={SCROLL_VIEWPORT}
                transition={enter(0.75, enterAt(idx, 0.08))}
                onClick={() => setSelectedCap(cap.id)}
                className={`p-6 sm:p-7 rounded-2xl border transition-all duration-300 cursor-pointer flex flex-col justify-between group ${
                  isSelected
                    ? 'bg-white border-[#873FFF] shadow-[0_16px_48px_-10px_rgba(135,63,255,0.22)] ring-1 ring-[#873FFF]/30'
                    : 'bg-white/80 hover:bg-white border-black/[0.08] hover:border-[#873FFF]/30 hover:shadow-lg'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div
                      className="w-11 h-11 rounded-xl flex items-center justify-center border border-black/[0.06] transition-transform group-hover:scale-105"
                      style={{ backgroundColor: `${cap.accent}15` }}
                    >
                      <Icon className="w-5 h-5" style={{ color: cap.accent }} />
                    </div>

                    <span className="font-mono text-[10px] tracking-wider uppercase px-2.5 py-1 rounded-full bg-black/5 border border-black/[0.06] text-neutral-600 font-semibold">
                      {cap.badge}
                    </span>
                  </div>

                  <h3 className="font-heading font-semibold text-lg text-[#181F2F] mb-2 tracking-tight group-hover:text-[#873FFF] transition-colors">
                    {cap.title}
                  </h3>

                  <p className="font-body text-xs sm:text-[13px] text-neutral-600 leading-relaxed mb-5">
                    {cap.description}
                  </p>
                </div>

                <div className="pt-4 border-t border-black/[0.06] space-y-2">
                  {cap.details.map((detail, dIdx) => (
                    <div key={dIdx} className="flex items-start gap-2 text-[11px] font-body text-neutral-700">
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#873FFF] shrink-0 mt-0.5" />
                      <span>{detail}</span>
                    </div>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
