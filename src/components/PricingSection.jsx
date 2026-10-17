import React from 'react';

export default function PricingSection({ onBackHome }) {
  return (
    <div id="pricing-deck" className="w-full min-h-screen bg-[#0A0D16] text-white flex flex-col items-center justify-center p-8 select-none">
      <div className="max-w-md w-full text-center space-y-4">
        <h1 className="font-heading text-4xl font-semibold tracking-tight">Our Pricing</h1>
        <p className="font-body text-neutral-400 text-sm">Amethyst Cloud Agent Infrastructure</p>
        <button
          onClick={onBackHome}
          className="rounded-xl px-5 py-2.5 bg-white/10 hover:bg-white/15 text-white font-mono text-xs uppercase tracking-wider transition-colors cursor-pointer"
        >
          Back to Home
        </button>
      </div>
    </div>
  );
}
