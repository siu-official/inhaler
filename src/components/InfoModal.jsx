import { useEffect } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { X } from 'lucide-react'
import { lockScroll } from '../lib/scroll'

export default function InfoModal({ open, title, children, onClose }) {
  useEffect(() => {
    lockScroll(!!open)
    const esc = (e) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', esc)
    return () => window.removeEventListener('keydown', esc)
  }, [open, onClose])
  return (
    <AnimatePresence>
      {open && (
        <motion.div className="fixed inset-0 z-[95] grid place-items-center bg-ink/40 p-4 backdrop-blur-sm" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={onClose}>
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={title}
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 20, opacity: 0 }}
            onClick={(e) => e.stopPropagation()}
            className="max-h-[80vh] w-full max-w-lg overflow-y-auto rounded-[28px] bg-ivory p-8 text-ink"
            data-lenis-prevent
          >
            <div className="flex items-start justify-between gap-4">
              <h3 className="display text-4xl text-forest">{title}</h3>
              <button onClick={onClose} className="grid h-10 w-10 shrink-0 place-items-center rounded-full hover:bg-mint" aria-label="Close">
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="mt-5 whitespace-pre-line text-sm leading-relaxed text-ink/70">{children}</div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
