import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Plus, Minus } from 'lucide-react'
import { cn } from '../../lib/utils'

export function FaqAccordion({ items = [], className }) {
  const [openIndex, setOpenIndex] = useState(0)

  const toggle = (idx) => {
    setOpenIndex(openIndex === idx ? null : idx)
  }

  return (
    <div className={cn('w-full flex flex-col gap-3', className)}>
      {items.map((item, idx) => {
        const isOpen = openIndex === idx
        return (
          <div
            key={item.id || idx}
            className={cn(
              'rounded-2xl transition-all duration-200 border',
              isOpen
                ? 'bg-white border-[#873FFF]/30 shadow-[0_8px_30px_-10px_rgba(135,63,255,0.12)]'
                : 'bg-white/60 hover:bg-white border-black/[0.06] hover:border-black/[0.12]'
            )}
          >
            <button
              type="button"
              onClick={() => toggle(idx)}
              className="w-full flex items-center justify-between py-5 px-6 text-left cursor-pointer select-none"
              aria-expanded={isOpen}
            >
              <span className="font-heading text-base sm:text-lg font-medium text-[#181F2F] tracking-tight pr-4">
                {item.question}
              </span>
              <span
                className={cn(
                  'w-8 h-8 rounded-full flex items-center justify-center transition-colors flex-shrink-0',
                  isOpen
                    ? 'bg-[#873FFF] text-white'
                    : 'bg-black/[0.05] text-[#181F2F] hover:bg-black/[0.1]'
                )}
              >
                {isOpen ? <Minus className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
              </span>
            </button>

            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.28, ease: [0.23, 1, 0.32, 1] }}
                  className="overflow-hidden"
                >
                  <div className="px-6 pb-6 pt-1 text-sm sm:text-[15px] font-body text-neutral-600 leading-relaxed border-t border-black/[0.04]">
                    {item.answer}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        )
      })}
    </div>
  )
}

export default FaqAccordion
