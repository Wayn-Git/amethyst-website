import React from 'react';
import { motion } from 'framer-motion';
import InViewTitle from '../ui/InViewTitle';
import {
  GoalProgressSkeleton,
  VaultEnclaveSkeleton,
  ExecutionPolicySkeleton,
  CommunicationRouterSkeleton,
  BrowserSandboxSkeleton,
} from '../ui/FeatureSkeletons';

// Viewport trigger configuration for reliable, fluid scroll reveals
const viewportConfig = { once: true, amount: 0.15 };

export default function ProductStorySection() {
  return (
    <section
      id="product-story"
      className="w-full text-[#181F2F] overflow-hidden relative selection:bg-[#873FFF] selection:text-white border-t border-black/[0.06]"
    >
      {/* =====================================================================
          STORY BLOCK 1: Proactively helps with your goals and suggests ideas
          Layout: Visual on Left (GoalProgressSkeleton), Text on Right
          Background: Cool White / Slate Silk (#F2F4F7)
         ===================================================================== */}
      <div className="w-full bg-[#F2F4F7] border-b border-black/[0.06]">
        <div className="max-w-7xl mx-auto py-24 sm:py-32 px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            {/* Visual: Tailored Goal Progress Wireframe Skeleton */}
            <div className="lg:col-span-6 flex items-center justify-center">
              <GoalProgressSkeleton />
            </div>

            {/* Text: Headline + Paragraph on Right */}
            <div className="lg:col-span-6 lg:pl-6">
              <InViewTitle
                as="h2"
                variant="line"
                text="Proactively helps with your goals and suggests ideas"
                lines={['Proactively helps with your', 'goals and suggests ideas']}
                className="font-heading font-medium text-3xl sm:text-4xl md:text-5xl text-[#181F2F] tracking-tight leading-[1.12] mb-6"
              />
              <motion.p
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={viewportConfig}
                transition={{ duration: 0.65, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
                className="font-body text-base sm:text-lg text-neutral-600 leading-relaxed max-w-xl"
              >
                Amethyst helps you stay on top of things, takes tasks and projects off your plate, and turns long-term goals into real progress. It learns from conversations, reflects on what matters and gets sharper, coming back with ideas built around what you actually need, ready to act on them under your direction.
              </motion.p>
            </div>
          </div>
        </div>
      </div>

      {/* =====================================================================
          STORY BLOCK 2: Your data is kept secure and private
          Layout: Text on Left, Visual on Right (VaultEnclaveSkeleton)
          Background: Warm White / Ivory Silk (#FAF8F5)
         ===================================================================== */}
      <div className="w-full bg-[#FAF8F5] border-b border-black/[0.06]">
        <div className="max-w-7xl mx-auto py-24 sm:py-32 px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            {/* Text: Headline + Paragraph on Left */}
            <div className="lg:col-span-6">
              <InViewTitle
                as="h2"
                variant="line"
                text="Your data is kept secure and private"
                lines={['Your data is kept', 'secure and private']}
                className="font-heading font-medium text-3xl sm:text-4xl md:text-5xl text-[#181F2F] tracking-tight leading-[1.12] mb-6"
              />
              <motion.p
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={viewportConfig}
                transition={{ duration: 0.65, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
                className="font-body text-base sm:text-lg text-neutral-600 leading-relaxed max-w-xl"
              >
                Save your logins to a secure credential store Amethyst can’t see, with 1Password integration coming soon. When shopping, a one-time card number is generated at checkout so your real card stays hidden from the merchant and your agent. Eligible purchases are covered by Amethyst's local protection, a first for AI agents, and your conversations are not shared with external ad systems.
              </motion.p>
            </div>

            {/* Visual: Secure Hardware Enclave Wireframe Skeleton */}
            <div className="lg:col-span-6 flex items-center justify-center">
              <VaultEnclaveSkeleton />
            </div>
          </div>
        </div>
      </div>

      {/* =====================================================================
          STORY BLOCK 3: Stay in control of what your agent does
          Layout: Visual on Left (ExecutionPolicySkeleton), Text on Right
          Background: Soft Cool Grey (#F0F2F5)
         ===================================================================== */}
      <div className="w-full bg-[#F0F2F5] border-b border-black/[0.06]">
        <div className="max-w-7xl mx-auto py-24 sm:py-32 px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            {/* Visual: Deterministic Policy Gate Wireframe Skeleton */}
            <div className="lg:col-span-6 flex items-center justify-center">
              <ExecutionPolicySkeleton />
            </div>

            {/* Text: Headline + Paragraph on Right */}
            <div className="lg:col-span-6 lg:pl-6">
              <InViewTitle
                as="h2"
                variant="line"
                text="Stay in control of what your agent does"
                lines={['Stay in control of', 'what your agent does']}
                className="font-heading font-medium text-3xl sm:text-4xl md:text-5xl text-[#181F2F] tracking-tight leading-[1.12] mb-6"
              />
              <motion.p
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={viewportConfig}
                transition={{ duration: 0.65, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
                className="font-body text-base sm:text-lg text-neutral-600 leading-relaxed max-w-xl"
              >
                Set clear limits on what Amethyst can and can't do without asking. Define exactly which actions require approval, from sending emails to making purchases, and review actions taken in an easy-to-read audit history. Every mutating operation runs through a local sandbox, keeping you firmly in the driver's seat.
              </motion.p>
            </div>
          </div>
        </div>
      </div>

      {/* =====================================================================
          STORY BLOCK 4: Designed around the way you already communicate
          Layout: Text on Left, Visual on Right (CommunicationRouterSkeleton)
          Background: Pure Canvas Silk (#F7F7F5)
         ===================================================================== */}
      <div className="w-full bg-[#F7F7F5] border-b border-black/[0.06]">
        <div className="max-w-7xl mx-auto py-24 sm:py-32 px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            {/* Text: Headline + Paragraph on Left */}
            <div className="lg:col-span-6">
              <InViewTitle
                as="h2"
                variant="line"
                text="Designed around the way you already communicate"
                lines={['Designed around the way', 'you already communicate']}
                className="font-heading font-medium text-3xl sm:text-4xl md:text-5xl text-[#181F2F] tracking-tight leading-[1.12] mb-6"
              />
              <motion.p
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={viewportConfig}
                transition={{ duration: 0.65, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
                className="font-body text-base sm:text-lg text-neutral-600 leading-relaxed max-w-xl"
              >
                No need to learn complicated prompt tricks or change how you talk. Reach Amethyst over WhatsApp, Telegram, or through our voice interface. Send voice notes while walking your dog or forward an email you don't have time to read, and Amethyst extracts the key details and acts on them.
              </motion.p>
            </div>

            {/* Visual: Multi-Channel Messaging Router Wireframe Skeleton */}
            <div className="lg:col-span-6 flex items-center justify-center">
              <CommunicationRouterSkeleton />
            </div>
          </div>
        </div>
      </div>

      {/* =====================================================================
          STORY BLOCK 5: Shared Computer & Dedicated Browser Sandbox
          Layout: Visual on Left (BrowserSandboxSkeleton), Text on Right
          Background: Delicate Warm Grey (#EFECE6)
         ===================================================================== */}
      <div className="w-full bg-[#EFECE6]">
        <div className="max-w-7xl mx-auto py-24 sm:py-32 px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            {/* Visual: Headless Browser & DOM Crawler Wireframe Skeleton */}
            <div className="lg:col-span-6 flex items-center justify-center">
              <BrowserSandboxSkeleton />
            </div>

            {/* Text: Headline + Paragraph on Right */}
            <div className="lg:col-span-6 lg:pl-6">
              <InViewTitle
                as="h2"
                variant="line"
                text="Shared computer, seamless collaboration"
                lines={['Shared computer,', 'seamless collaboration']}
                className="font-heading font-medium text-3xl sm:text-4xl md:text-5xl text-[#181F2F] tracking-tight leading-[1.12] mb-6"
              />
              <motion.p
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={viewportConfig}
                transition={{ duration: 0.65, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
                className="font-body text-base sm:text-lg text-neutral-600 leading-relaxed max-w-xl"
              >
                Watch Amethyst browse the web in real-time inside an isolated browser session, or let it work quietly in the background without stealing your cursor. Hand off tasks smoothly—start something yourself and let Amethyst finish it, or vice versa, with zero context loss.
              </motion.p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
