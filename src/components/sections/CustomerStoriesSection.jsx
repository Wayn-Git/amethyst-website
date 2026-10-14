import React from 'react';
import { motion } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';
import { enter, SCROLL_VIEWPORT } from '../../lib/reveal';

export default function CustomerStoriesSection() {
  return (
    <section
      id="testimonials"
      className="w-full bg-[#F7F7F5] text-[#181F2F] py-24 sm:py-32 px-4 sm:px-6 lg:px-8 border-t border-black/[0.06] relative overflow-hidden"
    >
      <div className="max-w-7xl mx-auto">
        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={SCROLL_VIEWPORT}
          transition={enter(0.7)}
          className="text-center mb-12 sm:mb-16"
        >
          <h2 className="font-heading font-normal text-3xl sm:text-4xl md:text-5xl text-[#181F2F] tracking-tight">
            More customer stories
          </h2>
        </motion.div>

        {/* 4-Column Masonry Flow with Top & Bottom Fade Vignettes (PubQ Staggered Layout) */}
        <div className="relative h-[860px] sm:h-[940px] lg:h-[1020px] overflow-hidden select-none">
          {/* Top & Bottom Soft Vignette Gradients */}
          <div className="absolute top-0 inset-x-0 h-28 sm:h-36 bg-gradient-to-b from-[#F7F7F5] via-[#F7F7F5]/85 to-transparent pointer-events-none z-20" />
          <div className="absolute bottom-0 inset-x-0 h-36 sm:h-52 bg-gradient-to-t from-[#F7F7F5] via-[#F7F7F5]/90 to-transparent pointer-events-none z-20" />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 items-start">
            {/* ============================================================
                COLUMN 1 (Staggered Offset: -mt-14 sm:-mt-20)
               ============================================================ */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={SCROLL_VIEWPORT}
              transition={enter(0.8, 0)}
              className="flex flex-col gap-5 -mt-12 sm:-mt-16 lg:-mt-20"
            >
              {/* Card 1.1: Peek-in Quote Card */}
              <div className="p-6 sm:p-7 rounded-[22px] bg-white border border-black/[0.06] shadow-[0_8px_24px_rgba(0,0,0,0.03)] hover:shadow-[0_12px_32px_rgba(0,0,0,0.06)] hover:-translate-y-1 transition-all duration-300">
                <p className="font-body text-[13.5px] text-[#242A38] leading-[1.6]">
                  &ldquo;That&rsquo;s it... Every routine task has been delegated to local agents without complex configurations.&rdquo;
                </p>
              </div>

              {/* Card 1.2: Brand Logo & Person Pill Card (Exact PubQ Match) */}
              <div className="p-6 sm:p-7 rounded-[22px] bg-white border border-black/[0.06] shadow-[0_8px_24px_rgba(0,0,0,0.03)] hover:shadow-[0_12px_32px_rgba(0,0,0,0.06)] hover:-translate-y-1 transition-all duration-300">
                <div className="flex items-center gap-3.5">
                  <div className="w-11 h-11 rounded-full bg-[#181F2F] text-white flex items-center justify-center font-heading font-black text-xs tracking-wider shrink-0 shadow-xs">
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
              </div>

              {/* Card 1.3: Quote Card with Company Attribution */}
              <div className="p-6 sm:p-7 rounded-[22px] bg-white border border-black/[0.06] shadow-[0_8px_24px_rgba(0,0,0,0.03)] hover:shadow-[0_12px_32px_rgba(0,0,0,0.06)] hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between">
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
              </div>

              {/* Card 1.4: Media Visual Card with Rounded-XL Arrow Button */}
              <div className="relative rounded-[22px] overflow-hidden min-h-[200px] bg-neutral-900 border border-black/[0.06] shadow-xs group cursor-pointer flex flex-col justify-between p-6">
                <img
                  src="/contents/robot-gripper.jpg"
                  alt="Sobi workspace"
                  className="absolute inset-0 w-full h-full object-cover opacity-60 group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />
                <div className="relative z-10 flex items-center justify-between">
                  <div className="px-3 py-1.5 rounded-lg bg-black/60 backdrop-blur-sm border border-white/20 text-white font-heading font-black text-[10px] tracking-wider">
                    SOBI
                  </div>
                  <div className="w-8 h-8 rounded-xl bg-[#873FFF] text-white flex items-center justify-center shadow-md group-hover:scale-105 transition-transform">
                    <ArrowUpRight className="w-4 h-4 stroke-[2.2]" />
                  </div>
                </div>
                <div className="relative z-10 text-white">
                  <span className="font-heading font-semibold text-xs text-white/90">
                    Sobi Robotics & Automation
                  </span>
                </div>
              </div>

              {/* Card 1.5: Deep Architecture Quote */}
              <div className="p-6 sm:p-7 rounded-[22px] bg-white border border-black/[0.06] shadow-[0_8px_24px_rgba(0,0,0,0.03)] hover:shadow-[0_12px_32px_rgba(0,0,0,0.06)] hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between">
                <p className="font-body text-[13.5px] text-[#242A38] leading-[1.6] mb-4">
                  &ldquo;The speed of local reasoning and zero dependency on remote clouds changed how our team ships code daily.&rdquo;
                </p>
                <div>
                  <h4 className="font-heading font-semibold text-[13px] text-[#181F2F]">
                    Staff Engineer
                  </h4>
                  <p className="font-body text-[11px] text-neutral-500">
                    Autonomous Systems Lab
                  </p>
                </div>
              </div>

              {/* Card 1.6: Bottom Peek Quote */}
              <div className="p-6 sm:p-7 rounded-[22px] bg-white border border-black/[0.06] shadow-[0_8px_24px_rgba(0,0,0,0.03)] hover:shadow-[0_12px_32px_rgba(0,0,0,0.06)] hover:-translate-y-1 transition-all duration-300">
                <p className="font-body text-[13.5px] text-[#242A38] leading-[1.6]">
                  &ldquo;Routine data extraction used to take hours. Now it takes seconds right inside our terminal.&rdquo;
                </p>
              </div>
            </motion.div>

            {/* ============================================================
                COLUMN 2 (Staggered Offset: -mt-4 sm:-mt-6)
               ============================================================ */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={SCROLL_VIEWPORT}
              transition={enter(0.8, 0.1)}
              className="flex flex-col gap-5 -mt-3 sm:-mt-5 lg:-mt-6"
            >
              {/* Card 2.1: Author Avatar Peek at Top */}
              <div className="p-5 sm:p-6 rounded-[22px] bg-white border border-black/[0.06] shadow-[0_8px_24px_rgba(0,0,0,0.03)] hover:shadow-[0_12px_32px_rgba(0,0,0,0.06)] hover:-translate-y-1 transition-all duration-300 flex items-center gap-3.5">
                <img
                  src="/team/wendy.jpg"
                  alt="Manager"
                  className="w-9 h-9 rounded-full object-cover shrink-0"
                />
                <span className="font-body text-[12px] text-neutral-600 font-medium">
                  Manager, World of Food
                </span>
              </div>

              {/* Card 2.2: Quote Card with Philip Luu */}
              <div className="p-6 sm:p-7 rounded-[22px] bg-white border border-black/[0.06] shadow-[0_8px_24px_rgba(0,0,0,0.03)] hover:shadow-[0_12px_32px_rgba(0,0,0,0.06)] hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between">
                <p className="font-body text-[13.5px] text-[#242A38] leading-[1.6] mb-6">
                  &ldquo;Everything&rsquo;s automated on our local machines, so tasks execute in seconds without waiting for queues. Both we and our team save hours each day.&rdquo;
                </p>
                <div className="flex items-center gap-3">
                  <img
                    src="/team/david.jpg"
                    alt="Philip Luu"
                    className="w-9 h-9 rounded-full object-cover shrink-0"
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
              </div>

              {/* Card 2.3: Visual Media Card with Rounded-XL Purple Arrow Button */}
              <div className="relative rounded-[22px] overflow-hidden min-h-[210px] bg-[#1A1F2C] border border-black/[0.06] shadow-sm group cursor-pointer flex flex-col justify-between p-6 text-white">
                <div
                  className="absolute inset-0 bg-cover bg-center opacity-45 group-hover:scale-105 transition-transform duration-500"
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
                  <div className="w-8 h-8 rounded-xl bg-[#873FFF] text-white flex items-center justify-center shadow-md group-hover:scale-105 transition-transform shrink-0">
                    <ArrowUpRight className="w-4 h-4 stroke-[2.2]" />
                  </div>
                </div>
              </div>

              {/* Card 2.4: Quote Card (Operations Lead) */}
              <div className="p-6 sm:p-7 rounded-[22px] bg-white border border-black/[0.06] shadow-[0_8px_24px_rgba(0,0,0,0.03)] hover:shadow-[0_12px_32px_rgba(0,0,0,0.06)] hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between">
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
              </div>

              {/* Card 2.5: Security & Privacy Quote with Kunal */}
              <div className="p-6 sm:p-7 rounded-[22px] bg-white border border-black/[0.06] shadow-[0_8px_24px_rgba(0,0,0,0.03)] hover:shadow-[0_12px_32px_rgba(0,0,0,0.06)] hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between">
                <p className="font-body text-[13.5px] text-[#242A38] leading-[1.6] mb-5">
                  &ldquo;Having our company documentation indexed on-device means queries never leave our hardware perimeter.&rdquo;
                </p>
                <div className="flex items-center gap-3">
                  <img
                    src="/team/kunal_bagate.png"
                    alt="Security Analyst"
                    className="w-9 h-9 rounded-full object-cover shrink-0"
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
              </div>

              {/* Card 2.6: Bottom Peek Card */}
              <div className="p-6 sm:p-7 rounded-[22px] bg-white border border-black/[0.06] shadow-[0_8px_24px_rgba(0,0,0,0.03)] hover:shadow-[0_12px_32px_rgba(0,0,0,0.06)] hover:-translate-y-1 transition-all duration-300">
                <p className="font-body text-[13.5px] text-[#242A38] leading-[1.6]">
                  &ldquo;The agent just reads the diff, asks for permission, and commits. Clean and reliable.&rdquo;
                </p>
              </div>
            </motion.div>

            {/* ============================================================
                COLUMN 3 (Staggered Higher: -mt-16 sm:-mt-22)
               ============================================================ */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={SCROLL_VIEWPORT}
              transition={enter(0.8, 0.2)}
              className="flex flex-col gap-5 -mt-14 sm:-mt-18 lg:-mt-22"
            >
              {/* Card 3.1: Cutoff Quote Snippet Peeking at Top */}
              <div className="p-6 sm:p-7 rounded-[22px] bg-white border border-black/[0.06] shadow-[0_8px_24px_rgba(0,0,0,0.03)] hover:shadow-[0_12px_32px_rgba(0,0,0,0.06)] hover:-translate-y-1 transition-all duration-300">
                <p className="font-body text-[13px] text-[#242A38] leading-[1.6] mb-3">
                  &ldquo;...sales channels. For us, Amethyst is an important part of modernizing and simplifying our autonomous delivery.&rdquo;
                </p>
                <div>
                  <h4 className="font-heading font-semibold text-[13px] text-[#181F2F]">
                    Product Owner
                  </h4>
                  <p className="font-body text-[11px] text-neutral-500">
                    Global contract catering company
                  </p>
                </div>
              </div>

              {/* Card 3.2: Taller Main Quote Card */}
              <div className="p-6 sm:p-7 rounded-[22px] bg-white border border-black/[0.06] shadow-[0_8px_24px_rgba(0,0,0,0.03)] hover:shadow-[0_12px_32px_rgba(0,0,0,0.06)] hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between">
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
              </div>

              {/* Card 3.3: Quote Card with Ronja Jännebring */}
              <div className="p-6 sm:p-7 rounded-[22px] bg-white border border-black/[0.06] shadow-[0_8px_24px_rgba(0,0,0,0.03)] hover:shadow-[0_12px_32px_rgba(0,0,0,0.06)] hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between">
                <p className="font-body text-[13.5px] text-[#242A38] leading-[1.6] mb-6">
                  &ldquo;Whenever our suppliers update catalogs or terms, Amethyst indexes everything locally so we can cross-examine contracts in seconds.&rdquo;
                </p>
                <div className="flex items-center gap-3">
                  <img
                    src="/team/zuzanna.jpg"
                    alt="Ronja Jännebring"
                    className="w-9 h-9 rounded-full object-cover shrink-0"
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
              </div>

              {/* Card 3.4: Brand Partnership Highlight */}
              <div className="p-6 sm:p-7 rounded-[22px] bg-white border border-black/[0.06] shadow-[0_8px_24px_rgba(0,0,0,0.03)] hover:shadow-[0_12px_32px_rgba(0,0,0,0.06)] hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between">
                <div className="flex items-center gap-2.5 mb-3">
                  <div className="px-3 py-1 rounded-lg bg-[#181F2F] text-white font-heading font-black text-[11px] tracking-wider">
                    SOBI
                  </div>
                  <span className="font-mono text-[11px] text-neutral-400">PARTNER 2024</span>
                </div>
                <p className="font-body text-[13px] text-[#242A38] leading-[1.5]">
                  Live across 4 operational hubs with zero downtime or cloud sync latency.
                </p>
              </div>

              {/* Card 3.5: Compliance Quote */}
              <div className="p-6 sm:p-7 rounded-[22px] bg-white border border-black/[0.06] shadow-[0_8px_24px_rgba(0,0,0,0.03)] hover:shadow-[0_12px_32px_rgba(0,0,0,0.06)] hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between">
                <p className="font-body text-[13.5px] text-[#242A38] leading-[1.6] mb-4">
                  &ldquo;The local-first architecture solved all our GDPR compliance bottlenecks overnight.&rdquo;
                </p>
                <div>
                  <h4 className="font-heading font-semibold text-[13px] text-[#181F2F]">
                    Chief Information Officer
                  </h4>
                  <p className="font-body text-[11px] text-neutral-500">
                    Nordic Retail Alliance
                  </p>
                </div>
              </div>

              {/* Card 3.6: Bottom Peek Quote */}
              <div className="p-6 sm:p-7 rounded-[22px] bg-white border border-black/[0.06] shadow-[0_8px_24px_rgba(0,0,0,0.03)] hover:shadow-[0_12px_32px_rgba(0,0,0,0.06)] hover:-translate-y-1 transition-all duration-300">
                <p className="font-body text-[13.5px] text-[#242A38] leading-[1.6]">
                  &ldquo;Zero token costs on repetitive cron workflows saved our infrastructure budget.&rdquo;
                </p>
              </div>
            </motion.div>

            {/* ============================================================
                COLUMN 4 (Staggered Offset: -mt-8 sm:-mt-12)
               ============================================================ */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={SCROLL_VIEWPORT}
              transition={enter(0.8, 0.3)}
              className="flex flex-col gap-5 -mt-6 sm:-mt-9 lg:-mt-12"
            >
              {/* Card 4.1: Top Media Pill Peeking at Top with Rounded-XL Arrow Button */}
              <div className="relative rounded-[22px] overflow-hidden p-5 sm:p-6 bg-[#18202F] text-white flex items-center justify-between shadow-[0_8px_24px_rgba(0,0,0,0.04)] hover:-translate-y-1 transition-all duration-300 cursor-pointer group">
                <div>
                  <span className="font-body text-xs sm:text-[13px] text-white/90">Read customer story</span>
                </div>
                <div className="w-8 h-8 rounded-xl bg-[#873FFF] text-white flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform shadow-sm">
                  <ArrowUpRight className="w-4 h-4 stroke-[2.2]" />
                </div>
              </div>

              {/* Card 4.2: Infrastructure Quote Card */}
              <div className="p-6 sm:p-7 rounded-[22px] bg-white border border-black/[0.06] shadow-[0_8px_24px_rgba(0,0,0,0.03)] hover:shadow-[0_12px_32px_rgba(0,0,0,0.06)] hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between">
                <p className="font-body text-[13.5px] text-[#242A38] leading-[1.6] mb-6">
                  &ldquo;We replaced five brittle cloud connectors with a single local daemon. Everything stays instantly responsive, even offline on a flight.&rdquo;
                </p>
                <div className="flex items-center gap-3">
                  <img
                    src="/team/felix.jpg"
                    alt="Felix S."
                    className="w-9 h-9 rounded-full object-cover shrink-0"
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
              </div>

              {/* Card 4.3: Secondary Quote Card with Bilal */}
              <div className="p-6 sm:p-7 rounded-[22px] bg-white border border-black/[0.06] shadow-[0_8px_24px_rgba(0,0,0,0.03)] hover:shadow-[0_12px_32px_rgba(0,0,0,0.06)] hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between">
                <p className="font-body text-[13.5px] text-[#242A38] leading-[1.6] mb-5">
                  &ldquo;Local agent loops with human-in-the-loop approvals are the only architecture we trust to run shell commands in developer environments.&rdquo;
                </p>
                <div className="flex items-center gap-3">
                  <img
                    src="/team/bilal_rukundi.png"
                    alt="Bilal Rukundi"
                    className="w-9 h-9 rounded-full object-cover shrink-0"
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
              </div>

              {/* Card 4.4: SOBI Centered Pill Card */}
              <div className="p-6 sm:p-7 rounded-[22px] bg-white border border-black/[0.06] shadow-[0_8px_24px_rgba(0,0,0,0.03)] hover:shadow-[0_12px_32px_rgba(0,0,0,0.06)] hover:-translate-y-1 transition-all duration-300 flex items-center justify-center">
                <div className="px-6 py-3 rounded-xl bg-[#181F2F] text-white font-heading font-black text-xs tracking-wider shadow-xs">
                  SOBI
                </div>
              </div>

              {/* Card 4.5: Studio / Workspace Media Card with Rounded-XL Arrow Button */}
              <div className="relative rounded-[22px] overflow-hidden min-h-[175px] bg-[#121622] border border-black/[0.06] shadow-xs group cursor-pointer flex flex-col justify-between p-6 text-white">
                <div className="flex items-center justify-between">
                  <span className="font-heading font-semibold text-xs sm:text-sm text-white/95">
                    Nexus Labs Case Study
                  </span>
                  <div className="w-8 h-8 rounded-xl bg-[#873FFF] text-white flex items-center justify-center shadow-md group-hover:scale-105 transition-transform">
                    <ArrowUpRight className="w-4 h-4 stroke-[2.2]" />
                  </div>
                </div>
                <p className="font-body text-[12px] text-white/70">
                  Read full autonomous deployment walkthrough
                </p>
              </div>

              {/* Card 4.6: Bottom Peek Quote */}
              <div className="p-6 sm:p-7 rounded-[22px] bg-white border border-black/[0.06] shadow-[0_8px_24px_rgba(0,0,0,0.03)] hover:shadow-[0_12px_32px_rgba(0,0,0,0.06)] hover:-translate-y-1 transition-all duration-300">
                <p className="font-body text-[13.5px] text-[#242A38] leading-[1.6]">
                  &ldquo;An operating system that actually respects local privacy while staying genuinely helpful.&rdquo;
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
