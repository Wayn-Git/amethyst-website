import { motion } from 'motion/react';
import { Cpu, Database, Sparkles, Terminal, Layers, ShieldCheck } from 'lucide-react';

export default function ShowcaseShimmer() {
  return (
    <section id="overview" className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-32">
      {/* Editorial Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 sm:mb-16">
        <div>
          <span className="font-mono text-xs text-[#B9C8F2] tracking-widest uppercase flex items-center gap-2 mb-2">
            <Sparkles className="w-3.5 h-3.5 text-[#873FFF]" />
            Local-First Architecture
          </span>
          <h2 className="font-heading font-medium text-3xl sm:text-5xl text-white tracking-tight">
            One engine. Complete privacy.
          </h2>
        </div>
        <p className="font-body text-white/70 text-sm sm:text-base max-w-md">
          Every tool, record, and model execution stays on your hardware. Explore the system primitives designed for zero cloud reliance.
        </p>
      </div>

      {/* Bento Grid with Shimmer Image Placeholders */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
        
        {/* Card 1: Main Product / Interface Shimmer (Large col-span-8) */}
        <motion.div
          whileHover={{ y: -4 }}
          transition={{ duration: 0.3 }}
          className="md:col-span-8 rounded-3xl bg-[#131722]/80 border border-white/10 p-6 sm:p-8 flex flex-col justify-between overflow-hidden relative group"
        >
          {/* Ambient Glow */}
          <div className="absolute -top-24 -right-24 w-80 h-80 bg-[#873FFF]/15 rounded-full blur-3xl pointer-events-none" />

          <div className="relative z-10 flex items-center justify-between mb-6">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-2xl bg-[#873FFF]/20 border border-[#873FFF]/40 flex items-center justify-center text-[#B9C8F2]">
                <Terminal className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-heading font-semibold text-lg text-white">Agent Loop & Real-Time Reasoning</h3>
                <p className="font-mono text-xs text-white/50">Streaming reasoning, tool traces, interactive approval</p>
              </div>
            </div>
            <span className="px-3 py-1 rounded-full bg-white/5 border border-white/10 text-[11px] font-mono text-[#B9C8F2]">
              Interactive Shell
            </span>
          </div>

          {/* Shimmer Image Slot for Chat / Reasoning Screen */}
          <div className="relative z-10 w-full h-64 sm:h-80 rounded-2xl bg-[#0B0E17] border border-white/10 overflow-hidden flex flex-col justify-between p-5 shimmer-effect">
            <div className="flex items-center justify-between border-b border-white/5 pb-3">
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-red-500/80" />
                <span className="w-2.5 h-2.5 rounded-full bg-yellow-500/80" />
                <span className="w-2.5 h-2.5 rounded-full bg-green-500/80" />
                <span className="font-mono text-[11px] text-white/40 ml-2">amethyst-core ~ agent:ollama-qwen</span>
              </div>
              <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                100% On-Device
              </span>
            </div>

            {/* Simulated UI Skeleton & Placeholder text */}
            <div className="space-y-3 my-auto">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-white/10 animate-pulse" />
                <div className="space-y-1.5 flex-1">
                  <div className="h-3.5 w-1/3 bg-white/15 rounded-md" />
                  <div className="h-2.5 w-2/3 bg-white/10 rounded-md" />
                </div>
              </div>
              <div className="p-3.5 rounded-xl bg-white/5 border border-white/10 space-y-2">
                <div className="h-3 w-4/5 bg-white/20 rounded" />
                <div className="h-3 w-3/5 bg-white/15 rounded" />
                <div className="h-3 w-2/5 bg-white/10 rounded" />
              </div>
            </div>

            <div className="flex items-center justify-between text-xs font-mono text-white/40 pt-2 border-t border-white/5">
              <span>[Product UI Preview Slot]</span>
              <span className="text-[#873FFF]">Awaiting screenshot asset</span>
            </div>
          </div>
        </motion.div>

        {/* Card 2: Knowledge Library Vault (col-span-4) */}
        <motion.div
          whileHover={{ y: -4 }}
          transition={{ duration: 0.3 }}
          className="md:col-span-4 rounded-3xl bg-[#131722]/80 border border-white/10 p-6 sm:p-8 flex flex-col justify-between overflow-hidden relative group"
        >
          <div className="relative z-10">
            <div className="w-10 h-10 rounded-2xl bg-indigo-500/20 border border-indigo-500/40 flex items-center justify-center text-indigo-300 mb-6">
              <Database className="w-5 h-5" />
            </div>
            <h3 className="font-heading font-semibold text-lg text-white mb-1">Universal Library</h3>
            <p className="font-body text-xs text-white/60 leading-relaxed mb-6">
              Eight doors, one store. Bookmarks, audio transcripts, papers, and notes searchable via semantic vector embedding on disk.
            </p>
          </div>

          {/* Shimmer Image Slot for Library */}
          <div className="relative z-10 w-full h-48 sm:h-56 rounded-2xl bg-[#0B0E17] border border-white/10 p-4 flex flex-col justify-between shimmer-effect">
            <div className="space-y-2.5">
              <div className="h-3.5 w-2/3 bg-white/20 rounded-md" />
              <div className="h-2.5 w-full bg-white/10 rounded-md" />
              <div className="h-2.5 w-4/5 bg-white/10 rounded-md" />
            </div>
            <div className="grid grid-cols-2 gap-2">
              <div className="h-14 rounded-lg bg-white/5 border border-white/10" />
              <div className="h-14 rounded-lg bg-white/5 border border-white/10" />
            </div>
            <div className="text-[10px] font-mono text-white/40 flex justify-between">
              <span>SQLite FTS5 + Vec</span>
              <span className="text-indigo-400">Plain Markdown</span>
            </div>
          </div>
        </motion.div>

        {/* Card 3: Local LLM Engine (col-span-4) */}
        <motion.div
          whileHover={{ y: -4 }}
          transition={{ duration: 0.3 }}
          className="md:col-span-4 rounded-3xl bg-[#131722]/80 border border-white/10 p-6 sm:p-8 flex flex-col justify-between overflow-hidden relative group"
        >
          <div className="relative z-10">
            <div className="w-10 h-10 rounded-2xl bg-emerald-500/20 border border-emerald-500/40 flex items-center justify-center text-emerald-300 mb-6">
              <Cpu className="w-5 h-5" />
            </div>
            <h3 className="font-heading font-semibold text-lg text-white mb-1">Zero-Cost Inference</h3>
            <p className="font-body text-xs text-white/60 leading-relaxed mb-6">
              Native Ollama integration or 21 cloud presets with zero lock-in. Run local models on your GPU without subscription fees.
            </p>
          </div>

          {/* Shimmer Image Slot */}
          <div className="relative z-10 w-full h-40 rounded-2xl bg-[#0B0E17] border border-white/10 p-4 flex flex-col justify-between shimmer-effect">
            <div className="flex items-center justify-between">
              <span className="text-xs font-mono text-emerald-400">Ollama Daemon</span>
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
            </div>
            <div className="space-y-2">
              <div className="h-2 w-full bg-white/10 rounded" />
              <div className="h-2 w-3/4 bg-white/10 rounded" />
            </div>
            <div className="text-[10px] font-mono text-white/40">[Hardware Telemetry Shimmer]</div>
          </div>
        </motion.div>

        {/* Card 4: Extensible Connectors & Skills (col-span-8) */}
        <motion.div
          whileHover={{ y: -4 }}
          transition={{ duration: 0.3 }}
          className="md:col-span-8 rounded-3xl bg-[#131722]/80 border border-white/10 p-6 sm:p-8 flex flex-col justify-between overflow-hidden relative group"
        >
          <div className="relative z-10 flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-2xl bg-amber-500/20 border border-amber-500/40 flex items-center justify-center text-amber-300">
                <Layers className="w-5 h-5" />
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

          {/* Shimmer Image Slot for Connectors */}
          <div className="relative z-10 w-full h-48 rounded-2xl bg-[#0B0E17] border border-white/10 p-5 flex flex-col justify-between shimmer-effect">
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 my-auto">
              {['Calendar Sync', 'GitHub Actions', 'File System', 'Memory DB'].map((name, i) => (
                <div key={i} className="p-3 rounded-xl bg-white/5 border border-white/10 flex flex-col gap-2">
                  <div className="w-5 h-5 rounded-md bg-white/15" />
                  <span className="text-[11px] font-mono text-white/80">{name}</span>
                </div>
              ))}
            </div>
            <div className="flex items-center justify-between text-[10px] font-mono text-white/40">
              <span>[Connector Grid Preview Slot]</span>
              <span className="text-amber-400">Extensible Plugin Bus</span>
            </div>
          </div>
        </motion.div>

      </div>
    </section>
  );
}
