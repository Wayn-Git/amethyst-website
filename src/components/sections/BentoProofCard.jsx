import React from 'react';
import DotMatrixText from '../ui/DotMatrixText';

// Keydata Soundwave / Equalizer Logo
function KeydataLogo({ className = 'h-5' }) {
  return (
    <div className={`flex items-center gap-2 select-none ${className}`}>
      <div className="flex items-center gap-0.5">
        <span className="w-[3px] h-3 bg-neutral-900 rounded-full" />
        <span className="w-[3px] h-4.5 bg-neutral-900 rounded-full" />
        <span className="w-[3px] h-3 bg-neutral-900 rounded-full" />
        <span className="w-[3px] h-2 bg-neutral-900 rounded-full" />
      </div>
      <span className="font-heading font-bold text-sm tracking-widest text-neutral-900 uppercase">
        KEYDATA
      </span>
      <span className="text-[8px] font-sans text-neutral-400 -mt-2">TM</span>
    </div>
  );
}

// Zuora Bold Lowercase Logo
function ZuoraLogo({ className = 'h-5' }) {
  return (
    <div className={`flex items-center select-none ${className}`}>
      <span className="font-heading font-extrabold text-2xl tracking-tighter text-neutral-900 lowercase">
        zuora
      </span>
    </div>
  );
}

// Cayuse Horse Silhouette Logo
function CayuseLogo({ className = 'h-5' }) {
  return (
    <div className={`flex items-center gap-2 select-none ${className}`}>
      <svg className="w-5 h-5 text-neutral-900" viewBox="0 0 24 24" fill="currentColor">
        <path d="M20.5 7.5c-.8-1.2-2.1-1.9-3.5-1.9-1.2 0-2.3.5-3.1 1.4L12 9 9.5 6.5C8.8 5.8 7.8 5.4 6.8 5.4c-1.3 0-2.5.6-3.3 1.7L2 9.2l1.6 1.2 1.4-1.8c.4-.6 1.1-.9 1.8-.9.6 0 1.1.2 1.5.6L11 11l-3.5 5.5c-.3.5-.8.8-1.4.8H4v2h2.1c1.3 0 2.5-.7 3.2-1.8L12.5 12l2.3 2.3c.6.6 1.4.9 2.2.9h3v-2h-3c-.3 0-.6-.1-.8-.3L14.7 11.4l1.8-2c.4-.4 1-.7 1.6-.7.7 0 1.4.3 1.8.9l1.6-1.1-.5-.7z" />
      </svg>
      <span className="font-heading font-bold text-base tracking-tight text-neutral-900 lowercase">
        cayuse
      </span>
    </div>
  );
}

function DotMatrixIcon({ className = 'w-4 h-4' }) {
  return (
    <svg className={className} viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
      <circle cx="3" cy="3" r="1.3" />
      <circle cx="8" cy="3" r="1.3" />
      <circle cx="13" cy="3" r="1.3" />
      <circle cx="3" cy="8" r="1.3" />
      <circle cx="8" cy="8" r="1.3" />
      <circle cx="13" cy="8" r="1.3" />
      <circle cx="3" cy="13" r="1.3" />
      <circle cx="8" cy="13" r="1.3" />
      <circle cx="13" cy="13" r="1.3" />
    </svg>
  );
}

/**
 * Floating Bento Proof Card - Exact PlayerZero Alignment
 *
 * 4 Columns:
 * 1. Keydata + 3x dot-matrix + "Faster ticket resolution time"
 * 2. Zuora + Quote from Mu Yang, SVP
 * 3. Cayuse + 90% dot-matrix + "Defects found before release"
 * 4. Connect copy + "Sign up" button
 */
export default function BentoProofCard({ className = '' }) {
  return (
    <div className={`w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 ${className}`}>
      <div className="bg-white rounded-[32px] sm:rounded-[40px] border border-black/[0.06] shadow-[0_12px_44px_-16px_rgba(0,0,0,0.06)] p-8 sm:p-12 lg:p-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-8">
          {/* Column 1: Keydata & 3x */}
          <div className="flex flex-col justify-between space-y-6">
            <KeydataLogo />
            <div>
              <DotMatrixText
                text="3x"
                activeRatio={1}
                dotSize={5}
                gap={3}
                className="mb-3"
              />
              <p className="font-body text-xs sm:text-[13px] text-neutral-600 leading-snug">
                Faster ticket resolution time
              </p>
            </div>
          </div>

          {/* Column 2: Zuora Testimonial */}
          <div className="flex flex-col justify-between space-y-4">
            <ZuoraLogo />
            <div>
              <blockquote className="font-body text-xs sm:text-[13px] text-neutral-700 leading-relaxed">
                &ldquo;We can now predict, with much higher confidence, how code changes might impact customers <em>before</em> those changes are ever deployed.&rdquo;
              </blockquote>
              <cite className="block font-body text-xs text-neutral-400 not-italic mt-2.5">
                — Mu Yang, SVP
              </cite>
            </div>
          </div>

          {/* Column 3: Cayuse & 90% */}
          <div className="flex flex-col justify-between space-y-6">
            <CayuseLogo />
            <div>
              <DotMatrixText
                text="90%"
                activeRatio={1}
                dotSize={5}
                gap={3}
                className="mb-3"
              />
              <p className="font-body text-xs sm:text-[13px] text-neutral-600 leading-snug">
                Defects found before release
              </p>
            </div>
          </div>

          {/* Column 4: Explanatory Copy & Sign up CTA */}
          <div className="flex flex-col justify-between space-y-6">
            <p className="font-body text-xs sm:text-[13px] text-neutral-700 leading-relaxed">
              Connect your codebase. Our models fix, understand, and simulate across large codebases in any language.
            </p>
            <div>
              <a
                href="https://github.com/Wayn-Git/Amethyst"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 px-4.5 py-2.5 bg-[#111622] hover:bg-black text-white rounded-xl font-body text-xs font-medium transition-all active:scale-[0.97] shadow-sm"
              >
                <DotMatrixIcon className="w-4 h-4 text-white/90" />
                <span>Sign up</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
