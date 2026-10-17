import React from 'react';
import { motion } from 'motion/react';

// Common subtle shimmer overlay for wireframe skeletons
const Shimmer = () => (
  <div
    className="absolute inset-0 pointer-events-none shimmer-effect opacity-30 z-10"
    aria-hidden="true"
  />
);

/**
 * 1. LocalEngineSkeleton
 * Architectural wireframe showing Amethyst's local-first engine:
 * Local Ollama runner, sqlite-vec hybrid embeddings, and deterministic permission gate.
 * Strictly adheres to Wayn Design System: squircle dashes (zero circular dots), 12px squircle geometry.
 */
export function LocalEngineSkeleton() {
  return (
    <div className="relative w-full h-[126px] rounded-xl bg-neutral-100/80 border border-black/[0.06] p-3 flex flex-col justify-between overflow-hidden select-none">
      <Shimmer />

      {/* Title bar wireframe: squircle dash indicators (NO circular dots) */}
      <div className="flex items-center justify-between pb-2 border-b border-black/[0.05]">
        <div className="flex items-center gap-1.5">
          <span className="w-2.5 h-1.5 rounded-[2px] bg-neutral-300" />
          <span className="w-2.5 h-1.5 rounded-[2px] bg-neutral-300" />
          <span className="w-2.5 h-1.5 rounded-[2px] bg-neutral-300" />
        </div>
        <div className="flex items-center gap-1.5 font-mono text-[9px] text-neutral-500 uppercase tracking-wider">
          <span className="w-1.5 h-1.5 rounded-[2px] bg-emerald-500 animate-pulse" />
          <span>127.0.0.1:8000</span>
        </div>
      </div>

      {/* Main 2-column local workspace view */}
      <div className="grid grid-cols-12 gap-2 py-1 items-center flex-1">
        {/* Left rail: SQLite & Ollama modules */}
        <div className="col-span-5 space-y-1">
          <div className="px-2 py-1 rounded-md bg-white border border-black/[0.04] flex items-center justify-between shadow-2xs">
            <span className="font-mono text-[8.5px] text-[#181F2F] font-medium">Ollama 11434</span>
            <span className="w-1.5 h-1.5 rounded-[2px] bg-emerald-500" />
          </div>

          <div className="px-2 py-1 rounded-md bg-white border border-black/[0.04] flex items-center justify-between shadow-2xs">
            <span className="font-mono text-[8.5px] text-neutral-600 font-medium">sqlite-vec</span>
            <span className="w-1.5 h-1.5 rounded-[2px] bg-[#873FFF]" />
          </div>
        </div>

        {/* Right viewport: Deterministic Permission Gate */}
        <div className="col-span-7 px-2.5 py-1.5 rounded-lg bg-white border border-black/[0.06] space-y-1.5 shadow-2xs">
          <div className="flex items-center justify-between">
            <span className="font-mono text-[8.5px] text-[#181F2F] font-semibold uppercase tracking-wide">
              Permission Gate
            </span>
            <span className="font-mono text-[8px] px-1 py-0.2 rounded-[3px] bg-amber-500/15 text-amber-800 uppercase font-medium">
              Review
            </span>
          </div>
          <div className="h-1.5 w-full rounded-[2px] bg-neutral-100" />
          <div className="flex items-center gap-1.5">
            <div className="h-4 flex-1 rounded-[4px] bg-[#181F2F] flex items-center justify-center">
              <span className="font-mono text-[7.5px] text-white uppercase font-medium">Approve</span>
            </div>
            <div className="h-4 w-9 rounded-[4px] bg-neutral-100 border border-black/[0.05] flex items-center justify-center">
              <span className="font-mono text-[7.5px] text-neutral-600 uppercase font-medium">Deny</span>
            </div>
          </div>
        </div>
      </div>

      {/* Footer status wireframe */}
      <div className="flex items-center justify-between pt-1.5 border-t border-black/[0.04] font-mono text-[8.5px] text-neutral-500">
        <span>VAULT: ~/.amethyst</span>
        <span className="text-emerald-700 font-semibold tracking-wide">100% PRIVATE</span>
      </div>
    </div>
  );
}

/**
 * 2. CloudRelaySkeleton
 * Architectural wireframe showing Cloudflare relay & multi-device sync:
 * 24/7 D1 Relay Worker, distributed web search router, and mobile companion stream.
 * Strictly adheres to Wayn Design System: squircle dashes (zero circular dots), 12px squircle geometry.
 */
export function CloudRelaySkeleton() {
  return (
    <div className="relative w-full h-[126px] rounded-xl bg-neutral-100/80 border border-[#873FFF]/25 p-3 flex flex-col justify-between overflow-hidden select-none">
      <Shimmer />

      {/* Title bar wireframe */}
      <div className="flex items-center justify-between pb-2 border-b border-black/[0.05]">
        <div className="flex items-center gap-1.5">
          <span className="w-2.5 h-1.5 rounded-[2px] bg-neutral-300" />
          <span className="w-2.5 h-1.5 rounded-[2px] bg-neutral-300" />
          <span className="w-2.5 h-1.5 rounded-[2px] bg-neutral-300" />
        </div>
        <div className="flex items-center gap-1.5 font-mono text-[9px] text-[#873FFF] uppercase tracking-wider font-semibold">
          <span className="w-1.5 h-1.5 rounded-[2px] bg-[#873FFF] shadow-[0_0_6px_rgba(135,63,255,0.6)]" />
          <span>RELAY.WORKERS.DEV</span>
        </div>
      </div>

      {/* Main Multi-device sync hub diagram */}
      <div className="grid grid-cols-3 gap-1.5 py-1 items-center flex-1">
        <div className="p-1.5 rounded-lg bg-white border border-black/[0.04] text-center space-y-0.5 shadow-2xs">
          <div className="font-mono text-[8.5px] text-neutral-700 font-semibold">Laptop</div>
          <div className="h-1 w-8 mx-auto rounded-[2px] bg-emerald-500/40" />
          <span className="font-mono text-[7.5px] text-neutral-400 block uppercase">Vault</span>
        </div>

        <div className="p-1.5 rounded-lg bg-[#873FFF]/12 border border-[#873FFF]/30 text-center space-y-0.5">
          <div className="font-mono text-[8.5px] text-[#873FFF] font-bold">D1 Relay</div>
          <div className="h-1 w-10 mx-auto rounded-[2px] bg-[#873FFF]/50" />
          <span className="font-mono text-[7.5px] text-[#873FFF]/90 block uppercase font-semibold">Always-On</span>
        </div>

        <div className="p-1.5 rounded-lg bg-white border border-black/[0.04] text-center space-y-0.5 shadow-2xs">
          <div className="font-mono text-[8.5px] text-neutral-700 font-semibold">Phone</div>
          <div className="h-1 w-8 mx-auto rounded-[2px] bg-emerald-500/40" />
          <span className="font-mono text-[7.5px] text-neutral-400 block uppercase">Capture</span>
        </div>
      </div>

      {/* Bottom search & whisper status */}
      <div className="px-2 py-1 rounded-md bg-white border border-black/[0.04] flex items-center justify-between font-mono text-[8.5px] shadow-2xs">
        <div className="flex items-center gap-1.5 text-neutral-700">
          <span className="w-1.5 h-1.5 rounded-[2px] bg-[#873FFF]" />
          <span>Search Router (Exa / Tavily)</span>
        </div>
        <span className="text-emerald-700 font-semibold">Whisper Ready</span>
      </div>
    </div>
  );
}

/**
 * 3. TeamVaultSkeleton
 * Architectural wireframe showing organizational shared vault:
 * Shared Enclave, centralized MCP connectors (GitHub, Slack, Google), and audit ledger.
 * Strictly adheres to Wayn Design System: squircle dashes (zero circular dots), 12px squircle geometry.
 */
export function TeamVaultSkeleton() {
  return (
    <div className="relative w-full h-[126px] rounded-xl bg-neutral-100/80 border border-black/[0.06] p-3 flex flex-col justify-between overflow-hidden select-none">
      <Shimmer />

      {/* Title bar wireframe */}
      <div className="flex items-center justify-between pb-2 border-b border-black/[0.05]">
        <div className="flex items-center gap-1.5">
          <span className="w-2.5 h-1.5 rounded-[2px] bg-neutral-300" />
          <span className="w-2.5 h-1.5 rounded-[2px] bg-neutral-300" />
          <span className="w-2.5 h-1.5 rounded-[2px] bg-neutral-300" />
        </div>
        <div className="flex items-center gap-1.5 font-mono text-[9px] text-[#181F2F] uppercase tracking-wider font-semibold">
          <span className="w-1.5 h-1.5 rounded-[2px] bg-blue-600" />
          <span>TEAM ENCLAVE</span>
        </div>
      </div>

      {/* Main Team Mesh diagram */}
      <div className="grid grid-cols-12 gap-2 py-1 items-center flex-1">
        {/* Left: Connected MCP Connectors */}
        <div className="col-span-5 space-y-1">
          <div className="px-1.5 py-0.5 rounded-[4px] bg-white border border-black/[0.04] flex items-center justify-between">
            <span className="font-mono text-[8px] text-neutral-600">GitHub MCP</span>
            <span className="w-1.5 h-1.5 rounded-[2px] bg-emerald-500" />
          </div>
          <div className="px-1.5 py-0.5 rounded-[4px] bg-white border border-black/[0.04] flex items-center justify-between">
            <span className="font-mono text-[8px] text-neutral-600">Slack / Linear</span>
            <span className="w-1.5 h-1.5 rounded-[2px] bg-emerald-500" />
          </div>
          <div className="px-1.5 py-0.5 rounded-[4px] bg-white border border-black/[0.04] flex items-center justify-between">
            <span className="font-mono text-[8px] text-neutral-600">G-Workspace</span>
            <span className="w-1.5 h-1.5 rounded-[2px] bg-emerald-500" />
          </div>
        </div>

        {/* Right: Multi-Seat Audit Ledger */}
        <div className="col-span-7 px-2.5 py-1.5 rounded-lg bg-white border border-black/[0.06] space-y-1 shadow-2xs">
          <div className="flex items-center justify-between font-mono text-[8px]">
            <span className="text-[#181F2F] font-semibold uppercase">Audit Stream</span>
            <span className="text-emerald-700 font-bold uppercase">Verified</span>
          </div>
          <div className="space-y-0.5">
            <div className="h-1.5 w-full rounded-[2px] bg-neutral-100 flex items-center px-1">
              <span className="font-mono text-[6.5px] text-neutral-500">engineer@org: read_vault</span>
            </div>
            <div className="h-1.5 w-5/6 rounded-[2px] bg-neutral-100 flex items-center px-1">
              <span className="font-mono text-[6.5px] text-neutral-500">ci-bot: dispatch_agent</span>
            </div>
          </div>
          <div className="pt-0.5 flex items-center justify-between font-mono text-[7.5px] text-neutral-400">
            <span>RBAC: ENFORCED</span>
            <span>SOC2 READY</span>
          </div>
        </div>
      </div>

      {/* Footer status wireframe */}
      <div className="flex items-center justify-between pt-1.5 border-t border-black/[0.04] font-mono text-[8.5px] text-neutral-500">
        <span>SEATS: MULTI-TENANT</span>
        <span className="text-blue-700 font-semibold tracking-wide">ORGANIZATIONAL VAULT</span>
      </div>
    </div>
  );
}
