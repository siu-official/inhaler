import { useEffect } from 'react'
import { AnimatePresence, m } from 'framer-motion'
import { X } from 'lucide-react'
import { MENU } from '../config/site'
import { useAuth } from '../store/useAuth'
import { lockScroll, scrollToId } from '../lib/scroll'
import ContactList from './ContactList'

// Phone menu: a plain panel with sections, pages and contact details.
export default function Menu({ open, onClose }) {
  const { user } = useAuth()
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
    scrollToId(id)
  }
  const link = 'block border-b border-ivory/10 py-3 text-lg font-semibold text-ivory hover:text-[#f3dc8f]'

  return (
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-[80]">
          <m.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={onClose} className="absolute inset-0 bg-black/40" />
          <m.div
            role="dialog"
            aria-modal="true"
            aria-label="Menu"
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.25, ease: 'easeOut' }}
            className="absolute inset-y-0 right-0 flex w-[min(88vw,24rem)] flex-col overflow-y-auto bg-forest px-6 pb-10 pt-5 text-ivory"
          >
            <div className="flex items-center justify-between">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#f3dc8f]">Menu</p>
              <button onClick={onClose} aria-label="Close menu" className="grid h-11 w-11 place-items-center rounded-full hover:bg-white/10">
                <X className="h-5 w-5" />
              </button>
            </div>
            <nav aria-label="Menu" className="mt-4">
              <ul>
                {MENU.map((item) => (
                  <li key={item.page || item.id}>
                    <a href={item.page ? `#/${item.page}` : `#${item.id}`} onClick={go(item.page || item.id)} className={link}>
                      {item.label}
                    </a>
                  </li>
                ))}
                <li>
                  <a href={user ? '#/dashboard' : '#/login'} onClick={go(user ? 'dashboard' : 'login')} className={link}>
                    {user ? 'My Dashboard' : 'Login / Register'}
                  </a>
                </li>
                <li>
                  <a href="#/admin" onClick={go('admin')} className={link}>
                    Admin Console
                  </a>
                </li>
              </ul>
              <a href="#/shop" onClick={go('shop')} className="btn mt-6 h-12 w-full bg-[#f3dc8f] font-bold text-[#14501b]">
                Shop now
              </a>
            </nav>
            <div className="mt-8">
              <ContactList dark />
            </div>
          </m.div>
        </div>
      )}
    </AnimatePresence>
  )
}
