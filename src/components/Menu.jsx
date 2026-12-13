import { useEffect } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { X } from 'lucide-react'
import { MENU } from '../config/site'
import { lockScroll, scrollToId } from '../lib/scroll'
import { Logo } from './Art'

const ease = [0.22, 1, 0.36, 1]

export default function Menu({ open, onClose }) {
  useEffect(() => {
    if (!open) return
    lockScroll(true)
    const esc = (e) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', esc)
    return () => {
      lockScroll(false)
      window.removeEventListener('keydown', esc)
    }
  }, [open, onClose])

  const go = (id) => (e) => {
    e.preventDefault()
    lockScroll(false)
    onClose()
    scrollToId(id, { wipe: true })
  }

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="Menu"
          className="fixed inset-0 z-[120] overflow-hidden bg-forest text-ivory"
          initial={{ clipPath: 'circle(0% at 92% 6%)' }}
          animate={{ clipPath: 'circle(150% at 92% 6%)' }}
          exit={{ clipPath: 'circle(0% at 92% 6%)' }}
          transition={{ duration: 0.9, ease }}
        >

          <div className="relative mx-auto flex h-full max-w-[1400px] flex-col px-6 py-6 lg:px-10">
            <div className="flex items-center justify-between">
              <Logo light />
              <motion.button
                onClick={onClose}
                aria-label="Close menu"
                initial={{ rotate: -90, opacity: 0 }}
                animate={{ rotate: 0, opacity: 1 }}
                whileHover={{ rotate: 90 }}
                transition={{ duration: 0.5 }}
                className="grid h-12 w-12 place-items-center rounded-full border border-ivory/25"
              >
                <X className="h-5 w-5" strokeWidth={1.5} />
              </motion.button>
            </div>

            <nav className="my-auto" aria-label="Menu">
              <ul>
                {MENU.map((m, i) => (
                  <li key={m.id} className="overflow-hidden border-b border-ivory/10">
                    <motion.a
                      href={`#${m.id}`}
                      onClick={go(m.id)}
                      initial={{ y: '110%' }}
                      animate={{ y: 0 }}
                      exit={{ y: '-110%', transition: { duration: 0.3 } }}
                      transition={{ duration: 0.9, ease, delay: 0.25 + i * 0.06 }}
                      className="group flex items-baseline gap-5 py-2 lg:py-3"
                    >
                      <span className="w-8 text-xs tabular-nums text-lime/70">0{i + 1}</span>
                      <span className="display text-[clamp(2.2rem,min(7vw,8.2vh),6rem)] leading-[1.05] transition-[font-variation-settings,transform,color] duration-500 [font-variation-settings:'wght'_400] group-hover:translate-x-4 group-hover:text-lime group-hover:[font-variation-settings:'wght'_650]">
                        {m.label}
                      </span>
                      <span className="ml-auto hidden text-sm text-ivory/40 transition-opacity group-hover:text-ivory/80 md:block">{m.hint}</span>
                    </motion.a>
                  </li>
                ))}
              </ul>
            </nav>

            <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1, transition: { delay: 0.8 } }} className="text-xs tracking-[0.25em] text-ivory/40 uppercase">
              The art of every breath
            </motion.p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
