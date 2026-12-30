<<<<<<< HEAD
import { useEffect, useState } from 'react'
import { Menu as MenuIcon, ShoppingBag } from 'lucide-react'
import { NAV } from '../config/site'
import { useCart } from '../store/useCart'
=======
<<<<<<< HEAD
import { useEffect, useState } from 'react'
import { Menu as MenuIcon, ShoppingBag } from 'lucide-react'
import { NAV } from '../config/site'
import { useCart } from '../store/cart'
>>>>>>> 96e8b31a3527d9564e553b4b5114b649fdf01a3c
import { scrollToId } from '../lib/scroll'
import { pageHref } from '../lib/router'
import { Logo } from './Art'
import Menu from './Menu'

<<<<<<< HEAD
// Always-visible bar: logo, Home / Shop / About Us / Contact, Order now, bag. Menu button on phones.
=======
// Always-visible bar: logo, links, highlighted Bulk Orders + Order now, bag. Menu button on phones.
>>>>>>> 96e8b31a3527d9564e553b4b5114b649fdf01a3c
export default function Header({ page }) {
  const { count, setOpen } = useCart()
  const [scrolled, setScrolled] = useState(false)
  const [active, setActive] = useState('')
  const [menu, setMenu] = useState(false)

  useEffect(() => {
    const on = () => {
      setScrolled(window.scrollY > 10)
      if (page !== 'home') return setActive('')
      const mid = window.innerHeight * 0.4
      let a = ''
<<<<<<< HEAD
      for (const n of NAV) {
        if (!n.id || n.id === 'home') continue
        const r = document.getElementById(n.id)?.getBoundingClientRect()
        if (r && r.top <= mid && r.bottom > mid) a = n.id
      }
      setActive(a || 'home')
=======
      NAV.forEach((n) => {
        const r = n.id && document.getElementById(n.id)?.getBoundingClientRect()
        if (r && r.top <= mid && r.bottom > mid) a = n.id
=======
import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion, useAnimationControls } from 'framer-motion'
import { ShoppingBag, Volume2, VolumeX } from 'lucide-react'
import { NAV } from '../config/site'
import { useCart } from '../store/cart'
import { scene, subscribe } from '../store/scene'
import { scrollToId } from '../lib/scroll'
import { sound } from '../lib/sound'
import { Logo } from './Art'
import Menu from './Menu'

export default function Header() {
  const { count, setOpen } = useCart()
  const [scrolled, setScrolled] = useState(false)
  const [dark, setDark] = useState(true)
  const [shown, setShown] = useState(scene.introDone)
  const [active, setActive] = useState('home')
  const [menu, setMenu] = useState(false)
  const [snd, setSnd] = useState(sound.on)
  const bag = useAnimationControls()
  const prev = useRef(count)

  useEffect(() => subscribe(() => setShown(scene.introDone)), [])
  useEffect(() => sound.subscribe(setSnd), [])

  // animated cart icon when items are added
  useEffect(() => {
    if (count > prev.current) bag.start({ rotate: [0, -14, 10, -6, 0], scale: [1, 1.18, 1], transition: { duration: 0.6 } })
    prev.current = count
  }, [count, bag])

  useEffect(() => {
    const on = () => {
      setScrolled(window.scrollY > 40)
      // light text over dark sections
      const y = 36
      let d = false
      document.querySelectorAll('[data-dark]').forEach((el) => {
        const r = el.getBoundingClientRect()
        if (r.top <= y && r.bottom > y && el.dataset.dark === 'true') d = true
      })
      setDark(d)
      let a = 'home'
      NAV.forEach((n) => {
        let el = document.getElementById(n.id)
        if (!el) return
        if (el.parentElement?.classList.contains('pin-spacer')) el = el.parentElement
        const r = el.getBoundingClientRect()
        if (r.top <= innerHeight * 0.45 && r.bottom > innerHeight * 0.45) a = n.id
>>>>>>> bf5a5a1d1262c331567778619f317beb6613b9e3
      })
      setActive(a)
>>>>>>> 96e8b31a3527d9564e553b4b5114b649fdf01a3c
    }
    on()
    window.addEventListener('scroll', on, { passive: true })
    return () => window.removeEventListener('scroll', on)
<<<<<<< HEAD
  }, [page])
=======
<<<<<<< HEAD
  }, [page])
=======
  }, [])
>>>>>>> bf5a5a1d1262c331567778619f317beb6613b9e3
>>>>>>> 96e8b31a3527d9564e553b4b5114b649fdf01a3c

  const go = (id) => (e) => {
    e.preventDefault()
    scrollToId(id)
  }
<<<<<<< HEAD
=======
<<<<<<< HEAD
>>>>>>> 96e8b31a3527d9564e553b4b5114b649fdf01a3c
  const linkCls = (on) => `border-b-2 py-1 text-[0.9rem] font-semibold transition-colors ${on ? 'border-[#2d7a2c] text-[#14321c]' : 'border-transparent text-[#14321c]/70 hover:text-[#14321c]'}`

  return (
    <>
      <header className={`fixed inset-x-0 top-0 z-50 border-b bg-[#FBF8EF]/95 backdrop-blur-md transition-shadow ${scrolled || page !== 'home' ? 'border-[#14321c]/10 shadow-[0_6px_24px_-16px_rgba(20,50,28,0.5)]' : 'border-transparent'}`}>
        <div className="mx-auto flex h-16 max-w-[1240px] items-center justify-between gap-4 px-4 lg:h-[4.5rem] lg:px-8">
          <a href="#home" onClick={go('home')} className="text-[#14321c]" aria-label="INHALE home">
            <Logo />
          </a>
          <nav className="hidden items-center gap-7 lg:flex" aria-label="Primary">
            {NAV.map((n) =>
              n.page ? (
                <a key={n.page} href={pageHref(n.page)} aria-current={page === n.page ? 'page' : undefined} className={linkCls(page === n.page)}>
                  {n.label}
                </a>
              ) : (
                <a key={n.id} href={`#${n.id}`} onClick={go(n.id)} aria-current={active === n.id ? 'true' : undefined} className={linkCls(active === n.id)}>
                  {n.label}
                </a>
              ),
            )}
          </nav>
          <div className="flex items-center gap-1.5">
<<<<<<< HEAD
            <a href="#/shop" onClick={go('shop')} className="inline-flex h-10 items-center whitespace-nowrap rounded-full bg-[#1f5a24] px-3.5 text-[0.82rem] font-bold text-white hover:bg-[#2a6e2f] sm:px-4 sm:text-sm">
=======
            <a href={pageHref('bulk')} className={`hidden h-10 items-center rounded-full border-2 px-4 text-sm font-bold md:inline-flex ${page === 'bulk' ? 'border-[#c9a640] bg-[#f3dc8f] text-[#14501b]' : 'border-[#d9b85a] bg-[#fbecc0] text-[#14501b] hover:bg-[#f3dc8f]'}`}>
              Bulk orders
            </a>
            <a href="#shop" onClick={go('shop')} className="inline-flex h-10 items-center whitespace-nowrap rounded-full bg-[#1f5a24] px-3.5 text-[0.82rem] font-bold text-white hover:bg-[#2a6e2f] sm:px-4 sm:text-sm">
>>>>>>> 96e8b31a3527d9564e553b4b5114b649fdf01a3c
              Order now
            </a>
            <button onClick={() => setOpen(true)} className="relative grid h-11 w-11 place-items-center rounded-full text-[#14321c] hover:bg-[#14321c]/5" aria-label={`Open bag, ${count} item${count === 1 ? '' : 's'}`}>
              <ShoppingBag className="h-5 w-5" strokeWidth={1.8} />
              {count > 0 && <span className="absolute right-0.5 top-0.5 grid h-5 min-w-5 place-items-center rounded-full bg-[#2d7a2c] px-1 text-[0.65rem] font-bold text-white">{count}</span>}
            </button>
            <button onClick={() => setMenu(true)} className="grid h-11 w-9 place-items-center rounded-full text-[#14321c] hover:bg-[#14321c]/5 lg:hidden" aria-label="Open menu" aria-expanded={menu}>
              <MenuIcon className="h-5 w-5" strokeWidth={1.8} />
            </button>
          </div>
        </div>
      </header>
<<<<<<< HEAD
=======
=======
  const ink = dark && !scrolled ? 'text-ivory' : 'text-forest'

  return (
    <>
      <motion.header
        initial={false}
        animate={{ y: shown ? 0 : -90, opacity: shown ? 1 : 0 }}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        className={`fixed inset-x-0 top-0 z-50 transition-[padding] duration-500 ${scrolled ? 'py-3' : 'py-5'}`}
      >
        <div
          className={`mx-auto flex max-w-[1400px] items-center justify-between px-5 transition-all duration-500 lg:px-10 ${
            scrolled ? 'glass mx-3 rounded-full py-2 shadow-[0_10px_40px_-20px_rgba(16,45,34,0.35)] lg:mx-auto lg:w-[calc(100%-2.5rem)]' : ''
          }`}
        >
          <a href="#home" onClick={go('home')} className={`transition-colors duration-500 ${ink}`} aria-label="INHALE home">
            <Logo light={dark && !scrolled} />
          </a>

          <div className="flex items-center gap-1 lg:gap-2">
            <nav className="mr-4 hidden items-center gap-8 lg:flex" aria-label="Primary">
              {NAV.map((n) => (
                <a key={n.id} href={`#${n.id}`} onClick={go(n.id)} className={`relative py-1 text-[0.8rem] font-medium tracking-wide transition-colors duration-500 ${ink}`}>
                  {n.label}
                  {active === n.id && <motion.span layoutId="nav-ind" className={`absolute -bottom-1 left-0 h-[2px] w-full rounded-full ${dark && !scrolled ? 'bg-lime' : 'bg-forest'}`} />}
                </a>
              ))}
            </nav>
            <button onClick={() => sound.toggle()} aria-pressed={snd} aria-label={snd ? 'Turn ambient sound off' : 'Turn ambient sound on'} className={`grid h-11 w-11 place-items-center rounded-full transition hover:bg-white/20 ${ink}`}>
              {snd ? <Volume2 className="h-[1.15rem] w-[1.15rem]" strokeWidth={1.6} /> : <VolumeX className="h-[1.15rem] w-[1.15rem]" strokeWidth={1.6} />}
            </button>
            <motion.button animate={bag} onClick={() => setOpen(true)} className={`relative grid h-11 w-11 place-items-center rounded-full transition hover:bg-white/20 ${ink}`} aria-label={`Open bag, ${count} item${count === 1 ? '' : 's'}`}>
              <ShoppingBag className="h-5 w-5" strokeWidth={1.6} />
              <AnimatePresence>
                {count > 0 && (
                  <motion.span
                    key={count}
                    initial={{ scale: 0.4, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    exit={{ scale: 0.4, opacity: 0 }}
                    className="absolute -right-0.5 -top-0.5 grid h-5 min-w-5 place-items-center rounded-full bg-lime px-1 text-[0.65rem] font-bold text-forest"
                  >
                    {count}
                  </motion.span>
                )}
              </AnimatePresence>
            </motion.button>
            <button onClick={() => setMenu(true)} className={`group ml-1 flex h-11 items-center gap-2 rounded-full px-3 text-[0.75rem] font-semibold uppercase tracking-[0.2em] ${ink}`} aria-label="Open menu" aria-expanded={menu}>
              <span className="hidden sm:inline">Menu</span>
              <span className="flex flex-col gap-1.5">
                <span className="block h-px w-6 bg-current transition-all group-hover:w-4" />
                <span className="block h-px w-6 bg-current" />
              </span>
            </button>
          </div>
        </div>
      </motion.header>
>>>>>>> bf5a5a1d1262c331567778619f317beb6613b9e3
>>>>>>> 96e8b31a3527d9564e553b4b5114b649fdf01a3c
      <Menu open={menu} onClose={() => setMenu(false)} />
    </>
  )
}
