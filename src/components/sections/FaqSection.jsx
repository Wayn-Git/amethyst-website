import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { enter, SCROLL_VIEWPORT } from '../../lib/reveal';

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
  const [openIndex, setOpenIndex] = useState(null);

  const toggleItem = (idx) => {
    setOpenIndex((prev) => (prev === idx ? null : idx));
  };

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
          className="mb-14 sm:mb-18"
        >
          <div className="font-mono text-xs uppercase tracking-widest text-neutral-500 mb-3">
            FREQUENTLY ASKED
          </div>
          <h2 className="font-heading font-medium text-3xl sm:text-4xl md:text-5xl tracking-tight text-[#181F2F]">
            A few things to know before you start.
          </h2>
        </motion.div>

        {/* Accordion List */}
        <div className="divide-y divide-black/[0.08] border-y border-black/[0.08] mb-14">
          {FAQ_ITEMS.map((item, idx) => {
            const isOpen = openIndex === idx;

            return (
              <div key={item.id} className="py-4 sm:py-5">
                <button
                  type="button"
                  onClick={() => toggleItem(idx)}
                  className="w-full flex items-center justify-between text-left group cursor-pointer select-none"
                  aria-expanded={isOpen}
                >
                  <div className="flex items-center gap-3">
                    {/* Caret Triangle matching screenshot */}
                    <motion.span
                      animate={{ rotate: isOpen ? 90 : 0 }}
                      transition={{ duration: 0.2, ease: 'easeInOut' }}
                      className="text-[#873FFF] group-hover:text-[#6a24dc] transition-colors text-xs font-mono shrink-0 select-none"
                    >
                      ▶
                    </motion.span>
                    <span className="font-heading font-normal text-sm sm:text-base text-[#181F2F] group-hover:text-[#873FFF] transition-colors tracking-tight">
                      {item.question}
                    </span>
                  </div>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{
                        type: 'spring',
                        stiffness: 340,
                        damping: 30,
                      }}
                      className="overflow-hidden"
                    >
                      <div className="pl-6 sm:pl-7 pt-3 pb-2 text-xs sm:text-[13px] font-body text-neutral-600 leading-relaxed max-w-2xl">
                        {item.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>

        {/* Support Links Footer matching screenshot */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={SCROLL_VIEWPORT}
          transition={enter(0.7, 0.2)}
          className="flex flex-wrap items-center gap-6 sm:gap-8 text-xs font-mono text-neutral-600"
        >
          <a
            href="https://github.com/Wayn-Git/Amethyst#installation"
            target="_blank"
            rel="noreferrer"
            className="hover:text-[#181F2F] underline underline-offset-4 decoration-black/20 hover:decoration-black transition-colors"
          >
            Installation help
          </a>
          <a
            href="https://discord.gg"
            target="_blank"
            rel="noreferrer"
            className="hover:text-[#181F2F] underline underline-offset-4 decoration-black/20 hover:decoration-black transition-colors"
          >
            Discord support
          </a>
          <a
            href="https://github.com/Wayn-Git/Amethyst/issues"
            target="_blank"
            rel="noreferrer"
            className="hover:text-[#181F2F] underline underline-offset-4 decoration-black/20 hover:decoration-black transition-colors"
          >
            Report an issue
          </a>
        </motion.div>
      </div>
    </section>
  );
}
