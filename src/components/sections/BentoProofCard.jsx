import React from 'react';
import DotMatrixText from '../ui/DotMatrixText';

function DotGridIcon({ className = 'w-4 h-4' }) {
  return (
    <svg className={className} viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
      <circle cx="3" cy="3" r="1.5" />
      <circle cx="8" cy="3" r="1.5" />
      <circle cx="13" cy="3" r="1.5" />
      <circle cx="3" cy="8" r="1.5" />
      <circle cx="8" cy="8" r="1.5" />
      <circle cx="13" cy="8" r="1.5" />
      <circle cx="3" cy="13" r="1.5" />
      <circle cx="8" cy="13" r="1.5" />
      <circle cx="13" cy="13" r="1.5" />
    </svg>
  );
}

/**
 * Floating 4-Column Proof Bento Card
 *
 * Implements:
 * - Miller's Law (Chunking): 4 distinct columns organize telemetry, proof, and CTAs.
 * - Law of Common Region: Clean white squircle container with hairline border.
 * - Fitts's Law: 12px squircle button with generous click target.
 */
export default function BentoProofCard({ className = '' }) {
  return (
    <div className={`w-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 ${className}`}>
      <div className="bg-white rounded-[24px] border border-black/[0.06] shadow-[0_8px_30px_rgb(0,0,0,0.04)] p-6 sm:p-8 lg:p-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-0 lg:divide-x lg:divide-black/[0.06]">
          {/* Column 1: Zero Cloud Egress / Air-Gapped */}
          <div className="flex flex-col justify-between lg:pr-8">
            <div>
              <div className="flex items-center gap-2 mb-6">
                <span className="font-mono text-[11px] font-semibold uppercase tracking-widest text-neutral-800">
                  KEYDATA
                </span>
                <span className="text-[10px] text-neutral-400 font-mono">/ ENCLAVE</span>
              </div>

              <div className="my-4">
                <DotMatrixText
                  text="0 BYTES"
                  activeRatio={1}
                  dotSize={3.5}
                  gap={2.5}
                  className="mb-2"
                />
              </div>
            </div>

            <p className="font-body text-xs sm:text-[13px] text-neutral-500 font-normal leading-relaxed mt-2">
              Zero cloud egress. 100% air-gapped local indexing and vector storage.
            </p>
          </div>

          {/* Column 2: Data Sovereignty Testimonial */}
          <div className="flex flex-col justify-between lg:px-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <span className="font-heading text-lg font-bold tracking-tight text-neutral-900 lowercase">
                  zuora
                </span>
                <span className="text-[10px] text-neutral-400 font-mono uppercase tracking-wider">/ ARCHITECTURE</span>
              </div>

              <blockquote className="font-body text-xs sm:text-[13px] text-neutral-600 leading-relaxed italic mb-4">
                &ldquo;We can now predict and execute agentic code with complete privacy before changes ever touch production.&rdquo;
              </blockquote>
            </div>

            <cite className="font-mono text-[10px] text-neutral-400 not-italic uppercase tracking-wider">
              — Lead Systems Architect
            </cite>
          </div>

          {/* Column 3: Token Streaming Inference */}
          <div className="flex flex-col justify-between lg:px-8">
            <div>
              <div className="flex items-center gap-2 mb-6">
                <span className="font-mono text-[11px] font-semibold uppercase tracking-widest text-neutral-800">
                  CAYUSE
                </span>
                <span className="text-[10px] text-neutral-400 font-mono">/ GGUF</span>
              </div>

              <div className="my-4">
                <DotMatrixText
                  text="82 TOK/S"
                  activeRatio={1}
                  dotSize={3.5}
                  gap={2.5}
                  className="mb-2"
                />
              </div>
            </div>

            <p className="font-body text-xs sm:text-[13px] text-neutral-500 font-normal leading-relaxed mt-2">
              Hardware-accelerated native model quantization across Metal &amp; CUDA.
            </p>
          </div>

          {/* Column 4: Explanatory Copy & 12px Squircle CTA */}
          <div className="flex flex-col justify-between lg:pl-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <span className="font-mono text-[11px] font-semibold uppercase tracking-widest text-neutral-800">
                  CONNECT
                </span>
              </div>

              <p className="font-body text-xs sm:text-[13px] text-neutral-600 font-normal leading-relaxed mb-6">
                Connect your local codebase and markdown vaults. Amethyst indexes, understands, and executes across workspaces.
              </p>
            </div>

            <div>
              <a
                href="https://github.com/Wayn-Git/Amethyst"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 px-4 py-2.5 bg-[#18202F] hover:bg-black text-white font-mono text-[11px] font-medium uppercase tracking-wider rounded-xl transition-all duration-160 active:scale-[0.97] shadow-sm"
              >
                <DotGridIcon className="w-3.5 h-3.5 text-white/90" />
                <span>Connect Runtime</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
