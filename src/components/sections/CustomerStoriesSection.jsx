import React from 'react';
import { motion } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';
import { enter, SCROLL_VIEWPORT } from '../../lib/reveal';

/**
 * Clean architectural testimonial card with disciplined squircle geometry
 */
function TestimonialCard({ children, className = '' }) {
  return (
    <motion.div
      whileHover={{ y: -3 }}
      transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
      whileTap={{ scale: 0.98 }}
      className={`p-6 sm:p-7 rounded-[20px] bg-white border border-black/[0.06] hover:border-black/15 shadow-[0_2px_12px_rgba(0,0,0,0.03)] hover:shadow-[0_8px_24px_rgba(0,0,0,0.06)] transition-colors duration-200 select-none ${className}`}
    >
      {children}
    </motion.div>
  );
}

export default function CustomerStoriesSection() {
  return (
    <section
      id="testimonials"
      className="w-full bg-[#F7F7F5] text-[#181F2F] py-24 sm:py-32 px-4 sm:px-6 lg:px-8 border-t border-black/[0.06] relative"
    >
      <div className="max-w-7xl mx-auto">
        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={SCROLL_VIEWPORT}
          transition={enter(0.7)}
          className="text-center mb-12 sm:mb-16 max-w-2xl mx-auto"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-[#873FFF]/10 border border-[#873FFF]/20 text-[#873FFF] text-xs font-mono font-medium tracking-widest uppercase mb-3">
            <span>TRUSTED BY BUILDERS</span>
          </div>
          <h2 className="font-heading font-medium text-3xl sm:text-4xl md:text-5xl text-[#181F2F] tracking-tight">
            More customer stories
          </h2>
        </motion.div>

        {/* 4-Column Clean Responsive Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 items-start">
          {/* ============================================================
              COLUMN 1
             ============================================================ */}
          <div className="flex flex-col gap-5">
            {/* Card 1.1: Brand Logo & Person Card */}
            <TestimonialCard>
              <div className="flex items-center gap-3.5 mb-4">
                <div className="w-11 h-11 rounded-xl bg-[#181F2F] text-white flex items-center justify-center font-heading font-black text-xs tracking-wider shrink-0 shadow-xs">
                  SOBI
                </div>
                <div>
                  <h3 className="font-heading font-semibold text-[14px] text-[#181F2F]">
                    Bibbi Kesenci
                  </h3>
                  <p className="font-body text-xs text-neutral-500">
                    CEO, Sobi
                  </p>
                </div>
              </div>
              <p className="font-body text-[13.5px] text-[#242A38] leading-[1.6]">
                &ldquo;Every routine task has been delegated to local agents without complex configurations. The local execution speed is remarkable.&rdquo;
              </p>
            </TestimonialCard>

            {/* Card 1.2: Media Visual Card */}
            <motion.div
              whileHover={{ y: -3 }}
              transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
              whileTap={{ scale: 0.98 }}
              className="relative rounded-[20px] overflow-hidden min-h-[220px] bg-neutral-900 border border-black/[0.06] shadow-xs group cursor-pointer flex flex-col justify-between p-6 transition-colors duration-200"
            >
              <img
                src="/contents/robot-gripper.jpg"
                alt="Sobi workspace"
                className="absolute inset-0 w-full h-full object-cover opacity-60 group-hover:scale-105 transition-transform duration-500 ease-out"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/40 to-transparent" />
              <div className="relative z-10 flex items-center justify-between">
                <div className="px-3 py-1.5 rounded-lg bg-black/60 backdrop-blur-sm border border-white/20 text-white font-heading font-black text-[10px] tracking-wider">
                  SOBI
                </div>
                <div className="w-8 h-8 rounded-xl bg-[#873FFF] text-white flex items-center justify-center shadow-md">
                  <ArrowUpRight className="w-4 h-4 stroke-[2.2]" />
                </div>
              </div>
              <div className="relative z-10 text-white">
                <span className="font-heading font-semibold text-xs text-white/95">
                  Sobi Robotics & Automation
                </span>
              </div>
            </motion.div>

            {/* Card 1.3: Quote Card with Company Attribution */}
            <TestimonialCard className="flex flex-col justify-between">
              <p className="font-body text-[13.5px] text-[#242A38] leading-[1.6] mb-6">
                &ldquo;We started with Amethyst in 2024, focused on their app. Since then, the partnership has grown &mdash; today Amethyst supports several of our developer workflows and sales channels.&rdquo;
              </p>
              <div>
                <h4 className="font-heading font-semibold text-[13px] text-[#181F2F]">
                  Product Owner
                </h4>
                <p className="font-body text-[11px] text-neutral-500">
                  Global contract catering company
                </p>
              </div>
            </TestimonialCard>

            {/* Card 1.4: Staff Engineer Quote */}
            <TestimonialCard className="flex flex-col justify-between">
              <p className="font-body text-[13.5px] text-[#242A38] leading-[1.6] mb-4">
                &ldquo;The speed of local reasoning and zero dependency on remote cloud queues completely transformed how our team ships code daily.&rdquo;
              </p>
              <div>
                <h4 className="font-heading font-semibold text-[13px] text-[#181F2F]">
                  Staff Engineer
                </h4>
                <p className="font-body text-[11px] text-neutral-500">
                  Autonomous Systems Lab
                </p>
              </div>
            </TestimonialCard>
          </div>

          {/* ============================================================
              COLUMN 2
             ============================================================ */}
          <div className="flex flex-col gap-5">
            {/* Card 2.1: Quote Card with Philip Luu */}
            <TestimonialCard className="flex flex-col justify-between">
              <p className="font-body text-[13.5px] text-[#242A38] leading-[1.6] mb-6">
                &ldquo;Everything&rsquo;s automated on our local machines, so tasks execute in seconds without waiting for queues. Both we and our team save hours each day.&rdquo;
              </p>
              <div className="flex items-center gap-3">
                <img
                  src="/team/david.jpg"
                  alt="Philip Luu"
                  className="w-9 h-9 rounded-xl object-cover shrink-0"
                />
                <div>
                  <h4 className="font-heading font-semibold text-[13px] text-[#181F2F]">
                    Philip Luu
                  </h4>
                  <p className="font-body text-[11px] text-neutral-500">
                    Owner, Rice & Noodles
                  </p>
                </div>
              </div>
            </TestimonialCard>

            {/* Card 2.2: Visual Media Card */}
            <motion.div
              whileHover={{ y: -3 }}
              transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
              whileTap={{ scale: 0.98 }}
              className="relative rounded-[20px] overflow-hidden min-h-[210px] bg-[#1A1F2C] border border-black/[0.06] shadow-xs group cursor-pointer flex flex-col justify-between p-6 text-white transition-colors duration-200"
            >
              <div
                className="absolute inset-0 bg-cover bg-center opacity-45 group-hover:scale-105 transition-transform duration-500 ease-out"
                style={{ backgroundImage: 'url(/about-rock-meadow.jpg)' }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0E131F]/90 via-[#0E131F]/50 to-transparent" />

              <div className="relative z-10">
                <span className="font-heading font-black text-xs tracking-wider uppercase text-white/90">
                  RICE & NOODLES
                </span>
              </div>

              <div className="relative z-10 flex items-end justify-between gap-3">
                <div>
                  <h4 className="font-heading font-semibold text-sm sm:text-base text-white tracking-tight">
                    Rice & Noodles
                  </h4>
                  <p className="font-body text-[11px] text-white/70">
                    Read customer story
                  </p>
                </div>
                <div className="w-8 h-8 rounded-xl bg-[#873FFF] text-white flex items-center justify-center shadow-md shrink-0">
                  <ArrowUpRight className="w-4 h-4 stroke-[2.2]" />
                </div>
              </div>
            </motion.div>

            {/* Card 2.3: Operations Lead */}
            <TestimonialCard className="flex flex-col justify-between">
              <p className="font-body text-[13.5px] text-[#242A38] leading-[1.6] mb-4">
                &ldquo;When we update schemas or product configs, it syncs everywhere instantly. If something fails, it alerts our team before any user notices.&rdquo;
              </p>
              <div>
                <h4 className="font-heading font-semibold text-[13px] text-[#181F2F]">
                  Operations Lead
                </h4>
                <p className="font-body text-[11px] text-neutral-500">
                  Retail Operations
                </p>
              </div>
            </TestimonialCard>

            {/* Card 2.4: Security Quote with Kunal / Marcus */}
            <TestimonialCard className="flex flex-col justify-between">
              <p className="font-body text-[13.5px] text-[#242A38] leading-[1.6] mb-5">
                &ldquo;Having our company documentation indexed on-device means queries never leave our hardware perimeter. Perfect for sensitive compliance.&rdquo;
              </p>
              <div className="flex items-center gap-3">
                <img
                  src="/team/kunal_bagate.png"
                  alt="Security Analyst"
                  className="w-9 h-9 rounded-xl object-cover shrink-0"
                />
                <div>
                  <h4 className="font-heading font-semibold text-[13px] text-[#181F2F]">
                    Marcus Vance
                  </h4>
                  <p className="font-body text-[11px] text-neutral-500">
                    Security Analyst, FinTech Group
                  </p>
                </div>
              </div>
            </TestimonialCard>
          </div>

          {/* ============================================================
              COLUMN 3
             ============================================================ */}
          <div className="flex flex-col gap-5">
            {/* Card 3.1: Taller Main Quote Card */}
            <TestimonialCard className="flex flex-col justify-between">
              <p className="font-body text-[13.5px] text-[#242A38] leading-[1.6] mb-8">
                &ldquo;What really stands out is how intuitive and user-friendly the system is &mdash; both for our administrators and for our developers, who get a seamless experience throughout the entire execution journey.&rdquo;
              </p>
              <div>
                <h4 className="font-heading font-semibold text-[13px] text-[#181F2F]">
                  Product Owner
                </h4>
                <p className="font-body text-[11px] text-neutral-500">
                  Global contract catering company
                </p>
              </div>
            </TestimonialCard>

            {/* Card 3.2: Quote Card with Ronja Jännebring */}
            <TestimonialCard className="flex flex-col justify-between">
              <p className="font-body text-[13.5px] text-[#242A38] leading-[1.6] mb-6">
                &ldquo;Whenever our suppliers update catalogs or terms, Amethyst indexes everything locally so we can cross-examine contracts in seconds.&rdquo;
              </p>
              <div className="flex items-center gap-3">
                <img
                  src="/team/zuzanna.jpg"
                  alt="Ronja Jännebring"
                  className="w-9 h-9 rounded-xl object-cover shrink-0"
                />
                <div>
                  <h4 className="font-heading font-semibold text-[13px] text-[#181F2F]">
                    Ronja J&auml;nnebring
                  </h4>
                  <p className="font-body text-[11px] text-neutral-500">
                    Manager, World of Food
                  </p>
                </div>
              </div>
            </TestimonialCard>

            {/* Card 3.3: Brand Partnership Highlight */}
            <TestimonialCard className="flex flex-col justify-between">
              <div className="flex items-center gap-2.5 mb-3">
                <div className="px-3 py-1 rounded-lg bg-[#181F2F] text-white font-heading font-black text-[11px] tracking-wider">
                  SOBI
                </div>
                <span className="font-mono text-[11px] text-neutral-400">PARTNER 2024</span>
              </div>
              <p className="font-body text-[13px] text-[#242A38] leading-[1.5]">
                Live across 4 operational hubs with zero downtime or cloud sync latency.
              </p>
            </TestimonialCard>

            {/* Card 3.4: Compliance Quote */}
            <TestimonialCard className="flex flex-col justify-between">
              <p className="font-body text-[13.5px] text-[#242A38] leading-[1.6] mb-4">
                &ldquo;The local-first architecture solved all our GDPR compliance bottlenecks overnight. Data stays strictly on employee hardware.&rdquo;
              </p>
              <div>
                <h4 className="font-heading font-semibold text-[13px] text-[#181F2F]">
                  Chief Information Officer
                </h4>
                <p className="font-body text-[11px] text-neutral-500">
                  Nordic Retail Alliance
                </p>
              </div>
            </TestimonialCard>
          </div>

          {/* ============================================================
              COLUMN 4
             ============================================================ */}
          <div className="flex flex-col gap-5">
            {/* Card 4.1: Infrastructure Quote Card */}
            <TestimonialCard className="flex flex-col justify-between">
              <p className="font-body text-[13.5px] text-[#242A38] leading-[1.6] mb-6">
                &ldquo;We replaced five brittle cloud connectors with a single local daemon. Everything stays instantly responsive, even offline on a flight.&rdquo;
              </p>
              <div className="flex items-center gap-3">
                <img
                  src="/team/felix.jpg"
                  alt="Felix S."
                  className="w-9 h-9 rounded-xl object-cover shrink-0"
                />
                <div>
                  <h4 className="font-heading font-semibold text-[13px] text-[#181F2F]">
                    Felix S.
                  </h4>
                  <p className="font-body text-[11px] text-neutral-500">
                    Infrastructure Lead, Sync Labs
                  </p>
                </div>
              </div>
            </TestimonialCard>

            {/* Card 4.2: Studio / Workspace Media Card */}
            <motion.div
              whileHover={{ y: -3 }}
              transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
              whileTap={{ scale: 0.98 }}
              className="relative rounded-[20px] overflow-hidden min-h-[175px] bg-[#121622] border border-black/[0.06] shadow-xs group cursor-pointer flex flex-col justify-between p-6 text-white transition-colors duration-200"
            >
              <div className="flex items-center justify-between">
                <span className="font-heading font-semibold text-xs sm:text-sm text-white/95">
                  Nexus Labs Case Study
                </span>
                <div className="w-8 h-8 rounded-xl bg-[#873FFF] text-white flex items-center justify-center shadow-md">
                  <ArrowUpRight className="w-4 h-4 stroke-[2.2]" />
                </div>
              </div>
              <p className="font-body text-[12px] text-white/70">
                Read full autonomous deployment walkthrough
              </p>
            </motion.div>

            {/* Card 4.3: Secondary Quote Card with Bilal */}
            <TestimonialCard className="flex flex-col justify-between">
              <p className="font-body text-[13.5px] text-[#242A38] leading-[1.6] mb-5">
                &ldquo;Local agent loops with human-in-the-loop approvals are the only architecture we trust to run shell commands in developer environments.&rdquo;
              </p>
              <div className="flex items-center gap-3">
                <img
                  src="/team/bilal_rukundi.png"
                  alt="Bilal Rukundi"
                  className="w-9 h-9 rounded-xl object-cover shrink-0"
                />
                <div>
                  <h4 className="font-heading font-semibold text-[13px] text-[#181F2F]">
                    Bilal Rukundi
                  </h4>
                  <p className="font-body text-[11px] text-neutral-500">
                    Core Architecture, Amethyst
                  </p>
                </div>
              </div>
            </TestimonialCard>

            {/* Card 4.4: Privacy Quote */}
            <TestimonialCard>
              <p className="font-body text-[13.5px] text-[#242A38] leading-[1.6]">
                &ldquo;An operating system that actually respects local privacy while staying genuinely helpful across every stage of the developer workflow.&rdquo;
              </p>
            </TestimonialCard>
          </div>
        </div>
      </div>
    </section>
  );
}
