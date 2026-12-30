<<<<<<< HEAD
import { Home, Store } from 'lucide-react'
import { useCart } from '../store/useCart'
import { scrollToId } from '../lib/scroll'

// Two-tab bar for phones: Home and Shop (the two pages).
export default function MobileNav({ page }) {
  const { open } = useCart()
  const tabs = [
    { id: 'home', label: 'Home', icon: Home, on: page === 'home' },
    { id: 'shop', label: 'Shop', icon: Store, on: page === 'shop' },
  ]
  return (
    <nav
      aria-label="Mobile"
      className={`fixed inset-x-0 bottom-0 z-[60] border-t border-[#14321c]/10 bg-[#FBF8EF] shadow-[0_-6px_20px_-12px_rgba(20,50,28,0.35)] lg:hidden ${open ? 'hidden' : ''}`}
      style={{ paddingBottom: 'env(safe-area-inset-bottom)' }}
    >
      <ul className="grid grid-cols-2">
        {tabs.map(({ id, label, icon: I, on }) => (
          <li key={id}>
            <a
              href={id === 'shop' ? '#/shop' : '#home'}
              onClick={(e) => {
                e.preventDefault()
                scrollToId(id)
              }}
              aria-current={on ? 'page' : undefined}
              className={`flex h-14 flex-col items-center justify-center gap-0.5 text-[0.7rem] font-bold ${on ? 'text-[#1f5a24]' : 'text-[#14321c]/55'}`}
            >
              <I className="h-5 w-5" strokeWidth={on ? 2.4 : 2} />
              {label}
            </a>
          </li>
        ))}
=======
import { useEffect, useState } from 'react'
<<<<<<< HEAD
import { m } from 'framer-motion'
import { Home, Store } from 'lucide-react'
=======
import { motion } from 'framer-motion'
import { Clock3, Home, Leaf, Sparkles, Store } from 'lucide-react'
>>>>>>> bf5a5a1d1262c331567778619f317beb6613b9e3
import { MOBILE_NAV } from '../config/site'
import { scrollToId } from '../lib/scroll'
import { useCart } from '../store/cart'

<<<<<<< HEAD
const ICONS = { Home, Store }
=======
const ICONS = { Home, Sparkles, Clock3, Leaf, Store }
>>>>>>> bf5a5a1d1262c331567778619f317beb6613b9e3

// Minimal frosted-glass tab bar for phones and tablets.
export default function MobileNav() {
  const [active, setActive] = useState('home')
  const [dark, setDark] = useState(true)
  const { open } = useCart()

  useEffect(() => {
    const pick = () => {
      const mid = window.innerHeight * 0.45
<<<<<<< HEAD
      let cur = ''
=======
      let cur = 'home'
>>>>>>> bf5a5a1d1262c331567778619f317beb6613b9e3
      for (const n of MOBILE_NAV) {
        let el = document.getElementById(n.id)
        if (!el) continue
        if (el.parentElement?.classList.contains('pin-spacer')) el = el.parentElement
        const r = el.getBoundingClientRect()
        if (r.top <= mid && r.bottom > mid) cur = n.id
      }
      setActive(cur)
      // adapt to the section behind the bar
      const y = window.innerHeight - 40
      let d = false
      document.querySelectorAll('[data-dark]').forEach((el) => {
        const r = el.getBoundingClientRect()
        if (r.top <= y && r.bottom > y && el.dataset.dark === 'true') d = true
      })
      setDark(d)
    }
    pick()
    window.addEventListener('scroll', pick, { passive: true })
    window.addEventListener('resize', pick)
    return () => {
      window.removeEventListener('scroll', pick)
      window.removeEventListener('resize', pick)
    }
  }, [])

  return (
    <nav
      aria-label="Mobile"
      className={`fixed inset-x-4 bottom-3 z-[60] transition-transform duration-500 lg:hidden ${open ? 'translate-y-[150%]' : ''}`}
      style={{ paddingBottom: 'env(safe-area-inset-bottom)' }}
    >
      <ul
<<<<<<< HEAD
        className={`mx-auto flex max-w-[12.5rem] items-stretch justify-between rounded-[18px] border px-1 backdrop-blur-xl backdrop-saturate-150 transition-colors duration-500 ${
=======
        className={`mx-auto flex max-w-sm items-stretch justify-between rounded-[18px] border px-1 backdrop-blur-xl backdrop-saturate-150 transition-colors duration-500 ${
>>>>>>> bf5a5a1d1262c331567778619f317beb6613b9e3
          dark ? 'border-white/12 bg-[#17231C]/55 shadow-[0_12px_30px_-14px_rgba(0,0,0,0.6)]' : 'border-[#17231C]/8 bg-[#F5F3EB]/65 shadow-[0_12px_30px_-16px_rgba(23,35,28,0.35)]'
        }`}
      >
        {MOBILE_NAV.map((n) => {
          const I = ICONS[n.icon]
          const on = active === n.id
          const base = dark ? (on ? 'text-ivory' : 'text-ivory/45') : on ? 'text-charcoal' : 'text-charcoal/40'
          return (
            <li key={n.id} className="relative flex-1">
<<<<<<< HEAD
              {on && <m.span layoutId="mnav-ind" className={`absolute left-1/2 top-0 h-[2px] w-5 -translate-x-1/2 rounded-full ${dark ? 'bg-ivory' : 'bg-forest'}`} transition={{ type: 'spring', stiffness: 420, damping: 36 }} />}
=======
              {on && <motion.span layoutId="mnav-ind" className={`absolute left-1/2 top-0 h-[2px] w-5 -translate-x-1/2 rounded-full ${dark ? 'bg-ivory' : 'bg-forest'}`} transition={{ type: 'spring', stiffness: 420, damping: 36 }} />}
>>>>>>> bf5a5a1d1262c331567778619f317beb6613b9e3
              <a
                href={`#${n.id}`}
                onClick={(e) => {
                  e.preventDefault()
                  scrollToId(n.id)
                }}
                aria-current={on ? 'true' : undefined}
                className={`flex h-[3.4rem] flex-col items-center justify-center gap-[5px] transition-colors duration-300 ${base}`}
              >
                <I className="h-[17px] w-[17px]" strokeWidth={on ? 1.7 : 1.35} />
                <span className="text-[0.58rem] font-medium tracking-[0.08em]">{n.label}</span>
              </a>
            </li>
          )
        })}
>>>>>>> 96e8b31a3527d9564e553b4b5114b649fdf01a3c
      </ul>
    </nav>
  )
}
