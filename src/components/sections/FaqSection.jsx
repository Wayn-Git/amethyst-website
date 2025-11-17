import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { enter, SCROLL_VIEWPORT } from '../../lib/reveal';

const FAQ_ITEMS = [
  {
    id: '01',
    number: '01',
    question: 'What do I need to get started with Amethyst?',
    answer:
      'Amethyst runs with a single command on macOS, Linux, and Windows. You only need your computer and your favorite local model runtime (like Ollama or LM Studio) or LLM API keys (Claude, OpenAI, Groq).',
  },
  {
    id: '02',
    number: '02',
    question: 'How does local-first privacy protect my code and credentials?',
    answer:
      'Amethyst operates entirely on your local machine with an air-gapped SQLite database and OS Keychain storage. Zero source code, telemetry, or conversation transcripts are ever sent to central servers.',
  },
  {
    id: '03',
    number: '03',
    question: 'Can I run agents completely offline with zero API costs?',
    answer:
      'Yes. Amethyst includes native local-model support for Ollama, llama.cpp, and LM Studio. You can run air-gapped open-weight models like Llama 3, DeepSeek, and Mistral with 100% offline autonomy and zero subscription fees.',
  },
  {
    id: '04',
    number: '04',
    question: 'How do agents connect to my desktop applications?',
    answer:
      'Agents connect through local protocols and OS accessibility APIs to tools like VS Code, Git, Slack, Chrome, PostgreSQL, and terminal shells. Every mutating action requires explicit user permission before execution.',
  },
  {
    id: '05',
    number: '05',
    question: 'What happens when my computer sleeps or shuts down?',
    answer:
      'Because Amethyst runs locally on your device, active agent loops pause automatically when your machine sleeps. If you need 24/7 background agents, you can run the amethyst daemon on a home lab server or Docker container.',
  },
  {
    id: '06',
    number: '06',
    question: 'Is Amethyst free and open source?',
    answer:
      'Yes. Amethyst is 100% free and open source under the permissive MIT license. You own your code, your models, and your data forever with zero vendor lock-in.',
  },
];

export default function FaqSection() {
  // In the reference layout, item 02 is open by default
  const [openIndex, setOpenIndex] = useState(1);

  const toggleItem = (idx) => {
    setOpenIndex(openIndex === idx ? null : idx);
  };

  return (
    <section
      id="faq"
      className="w-full bg-[#F7F7F5] text-[#181F2F] py-24 sm:py-32 lg:py-36 px-4 sm:px-6 lg:px-12 relative overflow-hidden border-t border-black/[0.06]"
    >
      <div className="max-w-7xl mx-auto relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* ============================================================
              LEFT COLUMN (Eyebrow, Multi-line Title, Subtext, Coral Button)
             ============================================================ */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={SCROLL_VIEWPORT}
            transition={enter(0.7)}
            className="lg:col-span-5 flex flex-col justify-between"
          >
            <div>
              {/* Eyebrow tag */}
              <p className="font-mono text-xs uppercase tracking-widest text-neutral-500 mb-8 sm:mb-10">
                FAQS
              </p>

              {/* Exact multi-line headline format */}
              <h2 className="font-heading font-light sm:font-normal text-4xl sm:text-5xl lg:text-[56px] text-[#181F2F] leading-[1.08] tracking-[-0.03em] mb-10 sm:mb-12">
                If some
                <br />
                things
                <br />
                wouldn&rsquo;t be
                <br />
                clear, some
                <br />
                answers
              </h2>

              {/* Subtext */}
              <div className="font-body text-neutral-600 text-sm sm:text-base leading-relaxed mb-8 sm:mb-10">
                <p>Still need help?</p>
                <p>Join with us to find answers.</p>
              </div>

              {/* Architectural Community Button (#181F2F matching design system) */}
              <a
                href="https://discord.gg"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center px-6 py-3.5 rounded-xl bg-[#181F2F] text-white font-body font-medium text-sm tracking-tight shadow-[0_4px_16px_rgba(24,31,47,0.18)] hover:bg-[#121622] active:scale-[0.97] transition-all duration-200 cursor-pointer"
              >
                Join our community
              </a>
            </div>
          </motion.div>

          {/* ============================================================
              RIGHT COLUMN (Numbered Accordion Items 01 - 06)
             ============================================================ */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={SCROLL_VIEWPORT}
            transition={enter(0.7, 0.1)}
            className="lg:col-span-7 flex flex-col border-t border-black/[0.08]"
          >
            {FAQ_ITEMS.map((item, idx) => {
              const isOpen = openIndex === idx;

              return (
                <div
                  key={item.id}
                  className="border-b border-black/[0.08] transition-colors"
                >
                  <button
                    type="button"
                    onClick={() => toggleItem(idx)}
                    className="w-full py-6 sm:py-7 flex items-start justify-between gap-4 text-left cursor-pointer group select-none"
                    aria-expanded={isOpen}
                  >
                    <div className="flex items-start gap-4 sm:gap-6 flex-1 min-w-0 pr-4">
                      {/* Item Number (01, 02, etc.) */}
                      <span className="font-mono text-xs sm:text-sm text-neutral-400 pt-0.5 sm:pt-1 w-6 sm:w-8 shrink-0">
                        {item.number}
                      </span>

                      {/* Question Text */}
                      <div className="flex-1">
                        <span
                          className={`font-heading text-base sm:text-[18px] font-normal tracking-tight transition-colors duration-200 ${
                            isOpen
                              ? 'text-[#181F2F] font-medium'
                              : 'text-[#181F2F]/80 group-hover:text-[#181F2F]'
                          }`}
                        >
                          {item.question}
                        </span>

                        {/* Animated Answer Body */}
                        <AnimatePresence initial={false}>
                          {isOpen && (
                            <motion.div
                              initial={{ height: 0, opacity: 0 }}
                              animate={{ height: 'auto', opacity: 1 }}
                              exit={{ height: 0, opacity: 0 }}
                              transition={{
                                duration: 0.32,
                                ease: [0.23, 1, 0.32, 1],
                              }}
                              className="overflow-hidden"
                            >
                              <div className="pt-3 sm:pt-4 text-neutral-600 font-body text-sm sm:text-[14.5px] leading-relaxed max-w-xl">
                                {item.answer}
                              </div>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>
                    </div>

                    {/* Architectural Indicator: Hollow tick when closed, solid Amethyst purple tick when open */}
                    <div className="pt-1.5 sm:pt-2 shrink-0">
                      {isOpen ? (
                        <motion.span
                          layoutId={`indicator-${item.id}`}
                          className="w-2.5 h-2.5 rounded-[3px] bg-[#873FFF] shadow-[0_0_8px_rgba(135,63,255,0.4)] block"
                        />
                      ) : (
                        <span className="w-2.5 h-2.5 rounded-[3px] border border-black/30 block group-hover:border-black/60 transition-colors" />
                      )}
                    </div>
                  </button>
                </div>
              );
            })}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
