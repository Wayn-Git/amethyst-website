import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Server,
  ShieldCheck,
  Zap,
  Terminal,
  Copy,
  Check,
  Cpu,
  Database,
  Lock,
  Layers,
  Activity,
  ArrowUpRight,
  GitBranch,
  Boxes,
  Workflow,
} from 'lucide-react';
import OrganicButton from './ui/OrganicButton';
import { InViewTitle } from './ui/InViewTitle';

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

const DEPLOY_TABS = [
  {
    id: 'docker',
    label: 'Docker Compose',
    filename: 'docker-compose.production.yml',
    code: `services:
  amethyst-core:
    image: ghcr.io/wayn-git/amethyst:latest
    container_name: amethyst-runtime
    restart: unless-stopped
    ports:
      - "127.0.0.1:8000:8000"
    environment:
      - AMETHYST_MODE=production
      - LOCAL_VAULT_PATH=/data/vault
      - AIR_GAPPED_STRICT=true
      - OLLAMA_HOST=http://host.docker.internal:11434
    volumes:
      - ~/.amethyst/vault:/data/vault:rw
    security_opt:
      - no-new-privileges:true
    deploy:
      resources:
        limits:
          memory: 2048M`,
  },
  {
    id: 'cli',
    label: 'Native CLI',
    filename: 'terminal.sh',
    code: `# Install production binary locally
curl -fsSL https://raw.githubusercontent.com/Wayn-Git/Amethyst/main/install.sh | bash

# Initialize encrypted vault & verify environment
amethyst init --vault-dir ~/.amethyst/vault --strict-isolation

# Start daemon as background service
amethyst daemon start --port 8000 --production`,
  },
  {
    id: 'python',
    label: 'Python Runtime',
    filename: 'runtime.py',
    code: `import asyncio
from amethyst.core import Runtime, LocalVault, SandboxPolicy

async def main():
    # Spin up air-gapped production agent loop
    runtime = await Runtime.bootstrap(
        vault=LocalVault(path="~/.amethyst/vault", auto_wal=True),
        sandbox=SandboxPolicy.STRICT,
        telemetry=False,
    )
    
    print(f"Amethyst production online: {runtime.status}")
    await runtime.serve(host="127.0.0.1", port=8000)

if __name__ == "__main__":
    asyncio.run(main())`,
  },
];

export default function BuildInProduction() {
  const [activeDeployTab, setActiveDeployTab] = useState(0);
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(DEPLOY_TABS[activeDeployTab].code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section id="production" className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-28">
      {/* Editorial Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 sm:mb-16">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/25 text-emerald-600 font-mono text-xs font-semibold tracking-wider uppercase mb-3">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            <InViewTitle text="Infrastructure Ready" variant="tracking" as="span" />
          </div>
          <InViewTitle
            text="Build in Production."
            variant="wipe"
            as="h2"
            className="font-heading font-medium text-3xl sm:text-5xl lg:text-6xl text-[#181F2F] tracking-tight"
          />
        </div>
        <InViewTitle
          text="Engineered for mission-critical offline operations, bare-metal deployment, and sandboxed AI agency with zero cloud dependencies."
          variant="blur"
          as="p"
          className="font-body text-[#181F2F]/70 text-sm sm:text-base max-w-md leading-relaxed"
        />
      </div>

      {/* Production Deployment Stage / Terminal */}
      <motion.div
        initial={{ opacity: 0, y: 32 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
        className="rounded-3xl bg-[#131722] border border-black/[0.08] shadow-[0_16px_40px_-12px_rgba(0,0,0,0.14)] p-5 sm:p-8 mb-8 overflow-hidden relative group text-white"
      >
        {/* Ambient Top Glow */}
        <div className="absolute -top-32 -right-32 w-96 h-96 bg-[#873FFF]/20 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-white/10 pb-5 mb-5">
          {/* Tab Switcher */}
          <div className="flex items-center gap-1.5 bg-white/5 p-1 rounded-xl border border-white/10 overflow-x-auto">
            {DEPLOY_TABS.map((tab, idx) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveDeployTab(idx)}
                className={`px-3.5 py-1.5 rounded-lg font-mono text-xs transition-all whitespace-nowrap cursor-pointer ${
                  activeDeployTab === idx
                    ? 'bg-[#8B5CF6] text-white shadow-sm font-semibold'
                    : 'text-white/60 hover:text-white hover:bg-white/5'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* Status + Copy Button */}
          <div className="flex items-center gap-3">
            <span className="hidden sm:flex items-center gap-1.5 text-[11px] font-mono text-emerald-400 bg-emerald-500/10 px-2.5 py-1 rounded-full border border-emerald-500/20">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
              Verified Spec
            </span>
            <button
              type="button"
              onClick={handleCopy}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white/10 hover:bg-white/15 border border-white/15 text-white text-xs font-mono transition-all active:scale-95 cursor-pointer"
              title="Copy snippet"
            >
              {copied ? (
                <>
                  <Check className="w-3.5 h-3.5 text-emerald-400" />
                  <span className="text-emerald-400 font-semibold">Copied!</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5 opacity-70" />
                  <span>Copy</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* Code Content */}
        <div className="relative z-10 bg-[#090C14] rounded-2xl border border-white/10 p-4 sm:p-6 font-mono text-xs sm:text-[13px] overflow-x-auto text-emerald-400/90 leading-relaxed">
          <div className="flex items-center justify-between text-white/40 pb-3 mb-3 border-b border-white/5 text-[11px]">
            <span>{DEPLOY_TABS[activeDeployTab].filename}</span>
            <span className="text-white/30">UTF-8 · LF</span>
          </div>
          <pre className="text-white/90 selection:bg-[#873FFF] selection:text-white">
            <code>{DEPLOY_TABS[activeDeployTab].code}</code>
          </pre>
        </div>

        {/* Live Diagnostics Strip */}
        <div className="relative z-10 mt-5 pt-4 border-t border-white/10 grid grid-cols-2 sm:grid-cols-4 gap-4 text-xs font-mono text-white/60">
          <div>
            <span className="text-white/35 block text-[10px] uppercase">Egress Leak</span>
            <span className="text-white font-medium text-emerald-400">0.00 bytes</span>
          </div>
          <div>
            <span className="text-white/35 block text-[10px] uppercase">Memory Floor</span>
            <span className="text-white font-medium">&lt; 140MB RAM</span>
          </div>
          <div>
            <span className="text-white/35 block text-[10px] uppercase">Cold Boot</span>
            <span className="text-white font-medium">&lt; 340ms</span>
          </div>
          <div>
            <span className="text-white/35 block text-[10px] uppercase">Local LLM Hook</span>
            <span className="text-white font-medium">Ollama / vLLM / GGUF</span>
          </div>
        </div>
      </motion.div>

      {/* Production Architecture Bento Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
        {/* Pillar 1 */}
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.8, delay: 0.05, ease: [0.16, 1, 0.3, 1] }}
          className="rounded-3xl bg-white border border-black/[0.08] shadow-[0_12px_36px_-10px_rgba(0,0,0,0.06)] p-6 sm:p-7 flex flex-col justify-between"
        >
          <div>
            <div className="w-10 h-10 rounded-xl bg-purple-500/10 border border-purple-500/20 flex items-center justify-center text-[#873FFF] mb-4">
              <Lock className="w-5 h-5" />
            </div>
            <h3 className="font-heading font-semibold text-lg text-[#181F2F] mb-2">
              Air-Gapped Vault Security
            </h3>
            <p className="font-body text-xs sm:text-sm text-[#181F2F]/65 leading-relaxed">
              Data never touches an external telemetry broker. SQLite WAL files, markdown indexes, and encrypted embeddings stay physically bound to your host drive.
            </p>
          </div>
          <div className="pt-6 mt-6 border-t border-black/[0.06] flex items-center justify-between text-[11px] font-mono text-neutral-500">
            <span>Storage Engine</span>
            <span className="text-[#873FFF] font-medium">SQLite-Vec + WAL</span>
          </div>
        </motion.div>

        {/* Pillar 2 */}
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.8, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
          className="rounded-3xl bg-white border border-black/[0.08] shadow-[0_12px_36px_-10px_rgba(0,0,0,0.06)] p-6 sm:p-7 flex flex-col justify-between"
        >
          <div>
            <div className="w-10 h-10 rounded-xl bg-blue-500/10 border border-blue-500/20 flex items-center justify-center text-blue-600 mb-4">
              <Boxes className="w-5 h-5" />
            </div>
            <h3 className="font-heading font-semibold text-lg text-[#181F2F] mb-2">
              Sandboxed Subprocess Execution
            </h3>
            <p className="font-body text-xs sm:text-sm text-[#181F2F]/65 leading-relaxed">
              Every bash command, Python script, and filesystem manipulation executes within an ephemeral sandbox with interactive human-in-the-loop authorization gates.
            </p>
          </div>
          <div className="pt-6 mt-6 border-t border-black/[0.06] flex items-center justify-between text-[11px] font-mono text-neutral-500">
            <span>Policy Enforcer</span>
            <span className="text-blue-600 font-medium">Zero-Trust Local</span>
          </div>
        </motion.div>

        {/* Pillar 3 */}
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.8, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
          className="rounded-3xl bg-white border border-black/[0.08] shadow-[0_12px_36px_-10px_rgba(0,0,0,0.06)] p-6 sm:p-7 flex flex-col justify-between"
        >
          <div>
            <div className="w-10 h-10 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-600 mb-4">
              <Activity className="w-5 h-5" />
            </div>
            <h3 className="font-heading font-semibold text-lg text-[#181F2F] mb-2">
              Telemetry-Free Observability
            </h3>
            <p className="font-body text-xs sm:text-sm text-[#181F2F]/65 leading-relaxed">
              Export standard JSON execution traces and OpenTelemetry metrics straight to your local Grafana or terminal logger without third-party vendor lock-in.
            </p>
          </div>
          <div className="pt-6 mt-6 border-t border-black/[0.06] flex items-center justify-between text-[11px] font-mono text-neutral-500">
            <span>Logging Protocol</span>
            <span className="text-emerald-600 font-medium">OTel / JSON-Lines</span>
          </div>
        </motion.div>
      </div>

      {/* Production Call-to-Action Strip */}
      <motion.div
        initial={{ opacity: 0, y: 28 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className="rounded-3xl bg-[#18202F] p-8 sm:p-10 flex flex-col sm:flex-row items-center justify-between gap-6 text-white shadow-xl relative overflow-hidden"
      >
        <div className="absolute -left-20 -bottom-20 w-64 h-64 bg-[#873FFF]/25 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10">
          <h3 className="font-heading font-semibold text-xl sm:text-2xl text-white mb-2">
            Ready to deploy your local AI operating system?
          </h3>
          <p className="font-body text-xs sm:text-sm text-white/70 max-w-lg">
            Clone the repository, inspect the source, and spin up Amethyst in under two minutes.
          </p>
        </div>

        <div className="relative z-10 flex items-center gap-3 shrink-0">
          <OrganicButton
            href="https://github.com/Wayn-Git/Amethyst"
            label="Explore on GitHub"
            variantColor="amethyst"
            size="md"
            icon={<GitHubIcon className="w-4 h-4 text-white group-hover/organic:rotate-12 transition-transform duration-200" />}
          />
        </div>
      </motion.div>
    </section>
  );
}
