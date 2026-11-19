import { motion } from 'motion/react';
import { Cpu, Database, Sparkles, Terminal, Layers, ShieldCheck, CheckCircle2, Play, Activity } from 'lucide-react';

export default function ShowcaseShimmer() {
  return (
    <section id="overview" className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-28">
      {/* Editorial Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 sm:mb-16">
        <div>
          <span className="font-mono text-xs text-brand tracking-widest uppercase flex items-center gap-2 mb-2 font-medium">
            <Sparkles className="w-3.5 h-3.5 text-brand" />
            Local-First Architecture
          </span>
          <h2 className="font-heading font-medium text-3xl sm:text-5xl text-ink tracking-tight">
            One engine. Complete privacy.
          </h2>
        </div>
        <p className="font-body text-ink/70 text-sm sm:text-base max-w-md">
          Every tool, record, and model execution stays on your hardware. Explore the system primitives designed for zero cloud reliance.
        </p>
      </div>

      {/* Bento Grid with High-Fidelity Interactive Preview Modules */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
        
        {/* Card 1: Main Product / Interface Stream (Large col-span-8) */}
        <motion.div
          whileHover={{ y: -3 }}
          transition={{ duration: 0.25 }}
          className="md:col-span-8 rounded-card bg-surface border border-black/[0.08] shadow-[0_16px_40px_-12px_rgba(0,0,0,0.12)] p-6 sm:p-8 flex flex-col justify-between overflow-hidden relative group text-white"
        >
          {/* Ambient Purple Glow */}
          <div className="absolute -top-24 -right-24 w-80 h-80 bg-brand/20 rounded-indicator blur-3xl pointer-events-none" />

          <div className="relative z-10 flex items-center justify-between mb-6">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-card bg-brand/20 border border-brand/40 flex items-center justify-center text-brand-tint">
                <Terminal className="w-5 h-5 text-brand-tint" />
              </div>
              <div>
                <h3 className="font-heading font-semibold text-lg text-white">Agent Loop & Real-Time Reasoning</h3>
                <p className="font-mono text-xs text-white/50">Streaming reasoning, tool traces, interactive approval</p>
              </div>
            </div>
            <span className="px-3 py-1 rounded-tag bg-white/10 border border-white/15 text-micro font-mono text-brand-tint">
              Interactive Shell
            </span>
          </div>

          {/* Interactive Shell Terminal Stream */}
          <div className="relative z-10 w-full rounded-card bg-obsidian border border-white/10 overflow-hidden flex flex-col p-5 font-mono text-xs">
            <div className="flex items-center justify-between border-b border-white/10 pb-3 mb-4">
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-indicator bg-chrome-red/80" />
                <span className="w-2.5 h-2.5 rounded-indicator bg-chrome-yellow/80" />
                <span className="w-2.5 h-2.5 rounded-indicator bg-chrome-green/80" />
                <span className="font-mono text-micro text-white/45 ml-2">amethyst-core ~ agent:ollama-qwen2.5</span>
              </div>
              <span className="text-micro font-mono px-2 py-0.5 rounded bg-emerald-500/15 text-emerald-400 border border-emerald-500/30 flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-indicator bg-emerald-400 animate-pulse" />
                100% On-Device
              </span>
            </div>

            {/* Simulated Live Reasoning Stream */}
            <div className="space-y-2.5 text-xs text-white/80">
              <div className="flex items-center gap-2 text-emerald-400">
                <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
                <span className="text-white/60">[0.8ms]</span>
                <span>Encrypted vault indexed (SQLite 3.45 + Vec0 extension)</span>
              </div>
              <div className="flex items-center gap-2 text-indigo-300">
                <Activity className="w-3.5 h-3.5 shrink-0 animate-pulse text-brand" />
                <span className="text-white/60">[2.1ms]</span>
                <span>Semantic retrieval score: 0.964 on local vector store</span>
              </div>
              <div className="p-3 rounded-control bg-white/[0.04] border border-white/[0.08] text-white/90">
                <span className="text-amber-300 font-semibold">&gt; Tool Action:</span> execute_local_command(<span className="text-emerald-300">&quot;git commit -m &apos;feat: encrypted storage&apos;&quot;</span>)
                <div className="mt-1 text-micro text-white/50 flex items-center justify-between">
                  <span>Interactive confirmation requested</span>
                  <span className="text-emerald-400 bg-emerald-400/10 px-2 py-0.5 rounded border border-emerald-400/20">Approved (Y)</span>
                </div>
              </div>
            </div>

            <div className="flex items-center justify-between text-micro font-mono text-white/40 pt-3 mt-3 border-t border-white/5">
              <span>Zero network sockets · Fully offline capable</span>
              <span className="text-brand font-semibold">Localhost Execution Loop</span>
            </div>
          </div>
        </motion.div>

        {/* Card 2: Knowledge Library Vault (col-span-4) */}
        <motion.div
          whileHover={{ y: -3 }}
          transition={{ duration: 0.25 }}
          className="md:col-span-4 rounded-card bg-surface border border-black/[0.08] shadow-[0_16px_40px_-12px_rgba(0,0,0,0.12)] p-6 sm:p-8 flex flex-col justify-between overflow-hidden relative group text-white"
        >
          <div className="relative z-10">
            <div className="w-10 h-10 rounded-card bg-indigo-500/20 border border-indigo-500/40 flex items-center justify-center text-indigo-300 mb-6">
              <Database className="w-5 h-5" />
            </div>
            <h3 className="font-heading font-semibold text-lg text-white mb-1">Universal Library</h3>
            <p className="font-body text-xs text-white/60 leading-relaxed mb-6">
              Eight doors, one store. Bookmarks, transcripts, papers, and notes searchable via semantic vector embedding on disk.
            </p>
          </div>

          {/* High-Fidelity Local Vault Records Preview */}
          <div className="relative z-10 w-full rounded-card bg-obsidian border border-white/10 p-4 flex flex-col justify-between font-mono text-xs">
            <div className="space-y-2 mb-3">
              <div className="p-2.5 rounded-lg bg-white/[0.04] border border-white/5 flex items-center justify-between">
                <span className="text-white/85 text-micro truncate">notes/2026-operating-system.md</span>
                <span className="text-micro text-emerald-400 bg-emerald-400/10 px-1.5 py-0.5 rounded">Indexed</span>
              </div>
              <div className="p-2.5 rounded-lg bg-white/[0.04] border border-white/5 flex items-center justify-between">
                <span className="text-white/85 text-micro truncate">audio/stanford-seminar.vtt</span>
                <span className="text-micro text-indigo-400 bg-indigo-400/10 px-1.5 py-0.5 rounded">Vector 1536d</span>
              </div>
            </div>
            <div className="text-micro font-mono text-white/40 flex justify-between border-t border-white/5 pt-2">
              <span>SQLite FTS5 + Vec</span>
              <span className="text-indigo-400 font-semibold">Plain Markdown Vault</span>
            </div>
          </div>
        </motion.div>

        {/* Card 3: Local LLM Engine (col-span-4) */}
        <motion.div
          whileHover={{ y: -3 }}
          transition={{ duration: 0.25 }}
          className="md:col-span-4 rounded-card bg-surface border border-black/[0.08] shadow-[0_16px_40px_-12px_rgba(0,0,0,0.12)] p-6 sm:p-8 flex flex-col justify-between overflow-hidden relative group text-white"
        >
          <div className="relative z-10">
            <div className="w-10 h-10 rounded-card bg-emerald-500/20 border border-emerald-500/40 flex items-center justify-center text-emerald-300 mb-6">
              <Cpu className="w-5 h-5" />
            </div>
            <h3 className="font-heading font-semibold text-lg text-white mb-1">Zero-Cost Inference</h3>
            <p className="font-body text-xs text-white/60 leading-relaxed mb-6">
              Native Ollama integration or 21 cloud presets with zero lock-in. Run local models on your GPU without subscription fees.
            </p>
          </div>

          {/* Hardware & Model Telemetry */}
          <div className="relative z-10 w-full rounded-card bg-obsidian border border-white/10 p-4 flex flex-col justify-between font-mono text-xs">
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs text-emerald-400 font-semibold flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-indicator bg-emerald-400" />
                Ollama Daemon Active
              </span>
              <span className="text-micro text-white/50">VRAM: 4.8 GB</span>
            </div>
            <div className="space-y-2 mb-2">
              <div className="w-full bg-white/10 rounded-indicator h-1.5 overflow-hidden">
                <div className="bg-emerald-400 h-full w-[42%]" />
              </div>
              <div className="flex justify-between text-micro text-white/60">
                <span>Qwen 2.5 7B Q4_K_M</span>
                <span className="text-emerald-400">54 tokens/sec</span>
              </div>
            </div>
            <div className="text-micro font-mono text-white/40 pt-2 border-t border-white/5">
              <span>Apple Silicon &amp; NVIDIA CUDA Native</span>
            </div>
          </div>
        </motion.div>

        {/* Card 4: Extensible Connectors & Skills (col-span-8) */}
        <motion.div
          whileHover={{ y: -3 }}
          transition={{ duration: 0.25 }}
          className="md:col-span-8 rounded-card bg-surface border border-black/[0.08] shadow-[0_16px_40px_-12px_rgba(0,0,0,0.12)] p-6 sm:p-8 flex flex-col justify-between overflow-hidden relative group text-white"
        >
          <div className="relative z-10 flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-card bg-amber-500/20 border border-amber-500/40 flex items-center justify-center text-amber-300">
                <Layers className="w-5 h-5 text-amber-300" />
              </div>
              <div>
                <h3 className="font-heading font-semibold text-lg text-white">Skills & Connectors Ecosystem</h3>
                <p className="font-mono text-xs text-white/50">Google Workspace, GitHub, Spotify, Todoist, and custom MCP tools</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-emerald-400" />
              <span className="text-xs font-mono text-white/70">Sandboxed execution</span>
            </div>
          </div>

          {/* Connector Grid Modules */}
          <div className="relative z-10 w-full rounded-card bg-obsidian border border-white/10 p-5 flex flex-col justify-between font-mono text-xs">
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 my-auto">
              {[
                { name: 'Calendar Sync', desc: 'Local Cache' },
                { name: 'GitHub Actions', desc: 'SSH Keys' },
                { name: 'Shell Runner', desc: 'Sandboxed' },
                { name: 'Vector Memory', desc: 'SQLite DB' },
              ].map((item, i) => (
                <div key={i} className="p-3 rounded-control bg-white/[0.04] border border-white/10 flex flex-col gap-1 hover:border-brand/40 transition-colors">
                  <span className="text-micro font-mono text-white font-medium">{item.name}</span>
                  <span className="text-micro font-mono text-white/50">{item.desc}</span>
                </div>
              ))}
            </div>
            <div className="flex items-center justify-between text-micro font-mono text-white/40 pt-3 mt-3 border-t border-white/5">
              <span>Model Context Protocol (MCP) Compatible</span>
              <span className="text-amber-400 font-semibold">Extensible Plugin Bus</span>
            </div>
          </div>
        </motion.div>

      </div>
    </section>
  );
}
