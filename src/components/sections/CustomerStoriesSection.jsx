import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { enter, SCROLL_VIEWPORT } from '../../lib/reveal';

export default function CustomerStoriesSection() {
  return (
    <section
      id="testimonials"
      className="w-full bg-[#F7F7F5] text-[#181F2F] py-24 sm:py-32 px-4 sm:px-6 lg:px-8 border-t border-black/[0.06] relative overflow-hidden"
    >
      <div className="max-w-7xl mx-auto">
        {/* Section Heading matching screenshot */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={SCROLL_VIEWPORT}
          transition={enter(0.7)}
          className="text-center mb-12 sm:mb-16"
        >
          <h2 className="font-heading font-normal text-3xl sm:text-4xl md:text-5xl text-[#181F2F] tracking-tight">
            More customer stories
          </h2>
        </motion.div>

        {/* 4-Column Staggered Grid with Top & Bottom Fade Mask */}
        <div
          className="relative py-2"
          style={{
            maskImage:
              'linear-gradient(to bottom, transparent 0%, black 8%, black 92%, transparent 100%)',
            WebkitMaskImage:
              'linear-gradient(to bottom, transparent 0%, black 8%, black 92%, transparent 100%)',
          }}
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5 items-start">
            {/* ============================================================
                COLUMN 1
               ============================================================ */}
            <div className="flex flex-col gap-4 sm:gap-5">
              {/* Card 1.1: Peek Quote Card */}
              <div className="p-6 rounded-[22px] bg-white border border-black/[0.04] shadow-[0_2px_12px_rgba(0,0,0,0.03)] opacity-60">
                <p className="font-body text-[13.5px] text-[#2D3748] leading-[1.6]">
                  &ldquo;That&rsquo;s it... Every routine task has been delegated to local agents.&rdquo;
                </p>
              </div>

              {/* Card 1.2: Brand Logo Card (Sobi / CEO) */}
              <motion.div
                whileHover={{ y: -3 }}
                transition={{ duration: 0.2 }}
                className="p-6 rounded-[22px] bg-white border border-black/[0.04] shadow-[0_2px_12px_rgba(0,0,0,0.03)] flex flex-col justify-between"
              >
                <div className="flex items-center gap-3.5 mb-4">
                  <div className="w-11 h-11 rounded-full bg-[#181F2F] text-white flex items-center justify-center font-heading font-extrabold text-[11px] tracking-wider shrink-0 shadow-xs">
                    SOBI
                  </div>
                  <div>
                    <h3 className="font-heading font-semibold text-[13px] text-[#181F2F]">
                      Bibbi Kesenci
                    </h3>
                    <p className="font-body text-[11px] text-neutral-500">
                      CEO, Sobi
                    </p>
                  </div>
                </div>
              </motion.div>

              {/* Card 1.3: Quote Card */}
              <motion.div
                whileHover={{ y: -3 }}
                transition={{ duration: 0.2 }}
                className="p-6 rounded-[22px] bg-white border border-black/[0.04] shadow-[0_2px_12px_rgba(0,0,0,0.03)] flex flex-col justify-between"
              >
                <p className="font-body text-[13.5px] text-[#2D3748] leading-[1.6] mb-6">
                  &ldquo;We started with Amethyst in 2024, focused on local tools. Since then, the partnership has grown &mdash; today Amethyst supports several of our developer workflows.&rdquo;
                </p>
                <div>
                  <h4 className="font-heading font-semibold text-[13px] text-[#181F2F]">
                    Product Owner
                  </h4>
                  <p className="font-body text-[11px] text-neutral-500">
                    Global contract catering company
                  </p>
                </div>
              </motion.div>

              {/* Card 1.4: Media Visual Card (Sobi Photo) */}
              <motion.div
                whileHover={{ y: -3 }}
                transition={{ duration: 0.2 }}
                className="relative rounded-[22px] overflow-hidden min-h-[160px] bg-neutral-900 border border-black/[0.05] shadow-xs group cursor-pointer"
              >
                <img
                  src="/contents/robot-gripper.jpg"
                  alt="Sobi environment"
                  className="w-full h-full object-cover opacity-60 group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-black/60" />
                <div className="absolute top-4 right-4 px-2.5 py-1 rounded-lg bg-black/60 backdrop-blur-sm border border-white/20 text-white font-heading font-extrabold text-[10px] tracking-wider">
                  SOBI
                </div>
                <div className="absolute bottom-4 left-4 text-white">
                  <span className="font-heading font-semibold text-xs text-white/90">
                    Sobi
                  </span>
                </div>
              </motion.div>
            </div>

            {/* ============================================================
                COLUMN 2
               ============================================================ */}
            <div className="flex flex-col gap-4 sm:gap-5">
              {/* Card 2.1: Peek Top Author */}
              <div className="p-6 rounded-[22px] bg-white border border-black/[0.04] shadow-[0_2px_12px_rgba(0,0,0,0.03)] opacity-60 flex items-center gap-3">
                <img
                  src="/team/wendy.jpg"
                  alt="Manager"
                  className="w-7 h-7 rounded-full object-cover shrink-0 grayscale"
                />
                <span className="font-body text-[12px] text-neutral-500">
                  Manager, World of Food
                </span>
              </div>

              {/* Card 2.2: Quote Card (Philip Luu) */}
              <motion.div
                whileHover={{ y: -3 }}
                transition={{ duration: 0.2 }}
                className="p-6 rounded-[22px] bg-white border border-black/[0.04] shadow-[0_2px_12px_rgba(0,0,0,0.03)] flex flex-col justify-between"
              >
                <p className="font-body text-[13.5px] text-[#2D3748] leading-[1.6] mb-6">
                  &ldquo;Everything&rsquo;s verified locally in the app, so developers just inspect clean diffs. Both we and our users save time.&rdquo;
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
              </motion.div>

              {/* Card 2.3: Visual Media Card (Rice & Noodles with Purple Circle CTA) */}
              <motion.div
                whileHover={{ y: -3 }}
                transition={{ duration: 0.2 }}
                className="relative rounded-[22px] overflow-hidden min-h-[185px] bg-[#1A1F2C] border border-black/[0.05] shadow-md group cursor-pointer flex flex-col justify-between p-5 text-white"
              >
                {/* Background image & overlay */}
                <div
                  className="absolute inset-0 bg-cover bg-center opacity-40 group-hover:scale-105 transition-transform duration-500"
                  style={{ backgroundImage: 'url(/about-rock-meadow.jpg)' }}
                />
                <div className="absolute inset-0 bg-[#0E131F]/70" />

                {/* Top Title Tag */}
                <div className="relative z-10">
                  <span className="font-heading font-extrabold text-[13px] tracking-wider uppercase text-white/90">
                    RICE & NOODLES
                  </span>
                </div>

                {/* Bottom Story Row with Circular Arrow CTA Button */}
                <div className="relative z-10 flex items-end justify-between gap-3">
                  <div>
                    <h4 className="font-heading font-semibold text-sm text-white tracking-tight">
                      Rice & Noodles
                    </h4>
                    <p className="font-body text-[11px] text-white/70">
                      Read customer story
                    </p>
                  </div>
                  <div className="w-9 h-9 rounded-full bg-[#5D5FEF] text-white flex items-center justify-center shadow-md group-hover:bg-[#4E50E5] group-hover:scale-105 transition-all shrink-0">
                    <ArrowUpRight className="w-4 h-4" />
                  </div>
                </div>
              </motion.div>

              {/* Card 2.4: Peek Bottom Quote */}
              <div className="p-6 rounded-[22px] bg-white border border-black/[0.04] shadow-[0_2px_12px_rgba(0,0,0,0.03)] opacity-60">
                <p className="font-body text-[13.5px] text-[#2D3748] leading-[1.6]">
                  &ldquo;When we update products or code, it pushes everywhere instantly...&rdquo;
                </p>
              </div>
            </div>

            {/* ============================================================
                COLUMN 3
               ============================================================ */}
            <div className="flex flex-col gap-4 sm:gap-5">
              {/* Card 3.1: Peek Top Quote */}
              <div className="p-6 rounded-[22px] bg-white border border-black/[0.04] shadow-[0_2px_12px_rgba(0,0,0,0.03)] opacity-60">
                <p className="font-body text-[13px] text-[#2D3748] leading-[1.6]">
                  &ldquo;...sales channels. For us, Amethyst is an important part of modernizing and simplifying our autonomous delivery.&rdquo;
                </p>
              </div>

              {/* Card 3.2: Large Quote Card */}
              <motion.div
                whileHover={{ y: -3 }}
                transition={{ duration: 0.2 }}
                className="p-6 sm:p-7 rounded-[22px] bg-white border border-black/[0.04] shadow-[0_2px_12px_rgba(0,0,0,0.03)] flex flex-col justify-between"
              >
                <p className="font-body text-[13.5px] text-[#2D3748] leading-[1.6] mb-8">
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
              </motion.div>

              {/* Card 3.3: Quote Card (Ronja Jännebring) */}
              <motion.div
                whileHover={{ y: -3 }}
                transition={{ duration: 0.2 }}
                className="p-6 rounded-[22px] bg-white border border-black/[0.04] shadow-[0_2px_12px_rgba(0,0,0,0.03)] flex flex-col justify-between"
              >
                <p className="font-body text-[13.5px] text-[#2D3748] leading-[1.6] mb-6">
                  &ldquo;When we update products or prices, it pushes everywhere instantly. If something sells out, it reflects across every channel.&rdquo;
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
              </motion.div>
            </div>

            {/* ============================================================
                COLUMN 4
               ============================================================ */}
            <div className="flex flex-col gap-4 sm:gap-5">
              {/* Card 4.1: Peek Top Media Card with Purple Button */}
              <div className="relative rounded-[22px] overflow-hidden p-5 bg-[#202738] text-white opacity-60 flex items-center justify-between">
                <div>
                  <span className="font-body text-xs text-white/80">Read customer story</span>
                </div>
                <div className="w-8 h-8 rounded-full bg-[#5D5FEF] text-white flex items-center justify-center shrink-0">
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </div>
              </div>

              {/* Card 4.2: Quote Card (Philip Luu) */}
              <motion.div
                whileHover={{ y: -3 }}
                transition={{ duration: 0.2 }}
                className="p-6 rounded-[22px] bg-white border border-black/[0.04] shadow-[0_2px_12px_rgba(0,0,0,0.03)] flex flex-col justify-between"
              >
                <p className="font-body text-[13.5px] text-[#2D3748] leading-[1.6] mb-6">
                  &ldquo;Everything&rsquo;s paid for in the app, so guests just pick up their food. Both we and our guests save time.&rdquo;
                </p>
                <div className="flex items-center gap-3">
                  <img
                    src="/team/felix.jpg"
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
              </motion.div>

              {/* Card 4.3: Quote Card (Ronja Jännebring) */}
              <motion.div
                whileHover={{ y: -3 }}
                transition={{ duration: 0.2 }}
                className="p-6 rounded-[22px] bg-white border border-black/[0.04] shadow-[0_2px_12px_rgba(0,0,0,0.03)] flex flex-col justify-between"
              >
                <p className="font-body text-[13.5px] text-[#2D3748] leading-[1.6] mb-6">
                  &ldquo;When we update products or prices, it pushes everywhere instantly. If something sells out, it reflects across every channel.&rdquo;
                </p>
                <div className="flex items-center gap-3">
                  <img
                    src="/team/wendy.jpg"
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
              </motion.div>

              {/* Card 4.4: Peek Bottom Brand Media Card */}
              <div className="p-6 rounded-[22px] bg-white border border-black/[0.04] shadow-[0_2px_12px_rgba(0,0,0,0.03)] opacity-60 flex items-center justify-center">
                <div className="px-4 py-1.5 rounded-full bg-[#181F2F] text-white font-heading font-extrabold text-xs tracking-wider">
                  SOBI
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
