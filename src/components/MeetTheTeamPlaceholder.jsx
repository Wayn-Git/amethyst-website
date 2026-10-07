import React from 'react';
import { ArrowLeft, Users, Sparkles } from 'lucide-react';

export default function MeetTheTeamPlaceholder({ onBackHome }) {
  return (
    <section className="w-full min-h-[90vh] flex flex-col items-center justify-center px-4 sm:px-6 lg:px-8 py-24 select-none">
      <div className="w-full max-w-4xl bg-white/80 backdrop-blur-md rounded-[28px] border border-black/[0.08] p-8 sm:p-12 md:p-16 shadow-[0_20px_50px_-20px_rgba(0,0,0,0.1)] text-center flex flex-col items-center">
        {/* Badge */}
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#873FFF]/10 border border-[#873FFF]/20 text-[#873FFF] text-xs font-mono tracking-wider uppercase mb-6">
          <Users className="w-3.5 h-3.5" />
          <span>New Section Under Construction</span>
        </div>

        {/* Heading */}
        <h1 className="font-heading text-4xl sm:text-5xl md:text-6xl font-medium tracking-tight text-[#181F2F] mb-4">
          Meet The Team
        </h1>

        {/* Subtitle */}
        <p className="font-body text-neutral-600 text-sm sm:text-base max-w-lg mb-8 leading-relaxed">
          Smooth transition sequence active. Standing by for layout instructions, roles, and member specs.
        </p>

        {/* Placeholders for team members */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 w-full max-w-2xl mb-10">
          {[1, 2, 3].map((item) => (
            <div
              key={item}
              className="rounded-2xl border border-dashed border-black/15 bg-neutral-50/70 p-6 flex flex-col items-center justify-center min-h-[170px]"
            >
              <div className="w-14 h-14 rounded-full bg-black/[0.06] flex items-center justify-center mb-3">
                <Sparkles className="w-5 h-5 text-neutral-400" />
              </div>
              <div className="h-3 w-20 bg-black/[0.08] rounded-full mb-2" />
              <div className="h-2.5 w-14 bg-black/[0.05] rounded-full" />
            </div>
          ))}
        </div>

        {/* Action Button */}
        <button
          type="button"
          onClick={onBackHome}
          className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#18202F] text-white hover:bg-[#121622] active:scale-[0.97] transition-all duration-200 text-xs sm:text-sm font-mono uppercase tracking-wider cursor-pointer shadow-md"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Return To Overview</span>
        </button>
      </div>
    </section>
  );
}
