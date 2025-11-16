import { motion } from 'framer-motion';
import { ArrowUpRight, HelpCircle, MessageSquare, BookOpen, Bug } from 'lucide-react';
import { enter, SCROLL_VIEWPORT } from '../../lib/reveal';
import { AnimatedShinyText } from '../ui/AnimatedShinyText';
import { FaqAccordion } from '../ui/FaqAccordion';

const FAQ_ITEMS = [
  {
    id: 'free',
    question: 'What is free, and what do I pay for?',
    answer:
      'Amethyst is 100% free and open source under the MIT license. You bring your own model API keys (Claude, OpenAI, Groq, Ollama) or run completely offline local models at zero cost. There are zero subscription tiers, proxy surcharges, or hidden cloud fees.',
  },
  {
    id: 'platforms',
    question: 'Which platforms can I use?',
    answer:
      'Amethyst runs natively on macOS (Apple Silicon & Intel), Windows 10/11, Linux (Ubuntu, Debian, Fedora, Arch), and Docker. An iOS companion app allows remote approval and notifications paired over your local network.',
  },
  {
    id: 'connect',
    question: 'Do I need to connect Gmail, Slack, or a cloud computer?',
    answer:
      'No. Amethyst operates entirely on your local machine by default. Cloud connectors to Slack, Google Workspace, GitHub, or Notion are entirely optional and store credentials exclusively in your local OS Keychain.',
  },
  {
    id: 'access',
    question: 'What can a bot access, and when does it ask for approval?',
    answer:
      'Bots can inspect files in your workspace for read-only analysis. However, any mutating action—modifying code, executing terminal commands, creating git commits, or making external network requests—triggers an interactive permission gate where you see the exact diff before approving.',
  },
  {
    id: 'local',
    question: 'Is my data local or in the cloud?',
    answer:
      '100% local. Your chat transcripts, memory graphs, API keys, and SQLite database live in ~/.amethyst on your own SSD. Nothing is uploaded to central servers or used to train third-party AI models.',
  },
  {
    id: 'phone',
    question: 'Does the phone app run my bots?',
    answer:
      'No. Your computer does all the heavy lifting and model execution. The phone app acts as an encrypted remote monitor and permission-approval device that lets you check progress while away from your desk.',
  },
  {
    id: 'off',
    question: 'What happens when my computer is off?',
    answer:
      'Because Amethyst is local-first, agents pause when your computer shuts down or sleeps. If you require 24/7 background scheduling, you can run the amethyst-host daemon on a headless Linux server, Docker container, or home lab.',
  },
  {
    id: 'help',
    question: 'Where can I get help?',
    answer:
      'Our team and community are active on GitHub and Discord. You can browse installation documentation, file issues, and connect with other developers building autonomous workflows.',
  },
];

export default function FaqSection() {
  return (
    <section
      id="faq"
      className="w-full bg-[#F7F7F5] text-[#181F2F] py-24 sm:py-32 px-4 sm:px-6 lg:px-8 border-t border-black/[0.06] relative"
    >
      <div className="max-w-4xl mx-auto">
        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={SCROLL_VIEWPORT}
          transition={enter(0.7)}
          className="mb-12 sm:mb-16"
        >
          {/* Animated Shiny Badge */}
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white border border-black/[0.08] shadow-xs mb-3">
            <span className="w-1.5 h-1.5 rounded-full bg-[#873FFF] animate-pulse" />
            <AnimatedShinyText className="text-[11px] font-mono tracking-widest uppercase text-neutral-600">
              FREQUENTLY ASKED QUESTIONS
            </AnimatedShinyText>
          </div>

          <h2 className="font-heading font-medium text-3xl sm:text-4xl md:text-5xl tracking-tight text-[#181F2F] mb-3">
            A few things to know before you start.
          </h2>
          <p className="font-body text-sm sm:text-base text-neutral-600 max-w-xl leading-relaxed">
            Everything you need to know about Amethyst architecture, security model, and local execution guarantees.
          </p>
        </motion.div>

        {/* Enhanced Accordion List */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={SCROLL_VIEWPORT}
          transition={enter(0.75, 0.1)}
          className="mb-14"
        >
          <FaqAccordion items={FAQ_ITEMS} />
        </motion.div>

        {/* Support Links Footer */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={SCROLL_VIEWPORT}
          transition={enter(0.7, 0.2)}
          className="p-6 rounded-2xl bg-white border border-black/[0.08] shadow-xs flex flex-wrap items-center justify-between gap-4"
        >
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-[#873FFF]/10 text-[#873FFF] flex items-center justify-center">
              <HelpCircle className="w-4 h-4" />
            </div>
            <div>
              <p className="font-heading font-semibold text-xs text-[#181F2F]">Still have questions?</p>
              <p className="font-body text-[11px] text-neutral-500">Reach the community or inspect the documentation</p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 sm:gap-3 text-xs font-mono">
            <a
              href="https://github.com/Wayn-Git/Amethyst#installation"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-black/[0.04] hover:bg-[#873FFF] text-neutral-700 hover:text-white border border-black/[0.06] hover:border-transparent transition-all duration-200 cursor-pointer"
            >
              <BookOpen className="w-3.5 h-3.5" />
              <span>Installation Docs</span>
              <ArrowUpRight className="w-3 h-3 opacity-60" />
            </a>

            <a
              href="https://discord.gg"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-black/[0.04] hover:bg-[#5865F2] text-neutral-700 hover:text-white border border-black/[0.06] hover:border-transparent transition-all duration-200 cursor-pointer"
            >
              <MessageSquare className="w-3.5 h-3.5" />
              <span>Discord Community</span>
              <ArrowUpRight className="w-3 h-3 opacity-60" />
            </a>

            <a
              href="https://github.com/Wayn-Git/Amethyst/issues"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-black/[0.04] hover:bg-[#181F2F] text-neutral-700 hover:text-white border border-black/[0.06] hover:border-transparent transition-all duration-200 cursor-pointer"
            >
              <Bug className="w-3.5 h-3.5" />
              <span>File Issue</span>
              <ArrowUpRight className="w-3 h-3 opacity-60" />
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
