import { useEffect, useState } from 'react'
import { Menu as MenuIcon, ShieldCheck, ShoppingBag, User } from 'lucide-react'
import { NAV } from '../config/site'
import { useAuth } from '../store/useAuth'
import { useCart } from '../store/useCart'
import { scrollToId } from '../lib/scroll'
import { pageHref } from '../lib/router'
import { Logo } from './Art'
import Menu from './Menu'

// Always-visible bar: logo, Home / Shop / About Us / Contact, Order now, bag. Menu button on phones.
export default function Header({ page }) {
  const { user } = useAuth()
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
      for (const n of NAV) {
        if (!n.id || n.id === 'home') continue
        const r = document.getElementById(n.id)?.getBoundingClientRect()
        if (r && r.top <= mid && r.bottom > mid) a = n.id
      }
      setActive(a || 'home')
    }
    on()
    window.addEventListener('scroll', on, { passive: true })
    return () => window.removeEventListener('scroll', on)
  }, [page])

  const go = (id) => (e) => {
    e.preventDefault()
    scrollToId(id)
  }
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
            <a
              href={user ? (user.role === 'admin' ? '#/admin' : '#/dashboard') : '#/login'}
              aria-label={user ? (user.role === 'admin' ? 'Admin Dashboard' : 'My Dashboard') : 'Login'}
              className={`inline-flex h-10 w-10 items-center justify-center gap-1.5 whitespace-nowrap rounded-full border text-[0.82rem] font-semibold transition-colors sm:w-auto sm:px-3.5 ${
                page === 'login' || page === 'dashboard' || page === 'admin'
                  ? 'border-[#1f5a24] bg-[#1f5a24]/10 text-[#14321c]'
                  : 'border-[#14321c]/15 text-[#14321c] hover:bg-[#14321c]/5'
              }`}
            >
              {user?.role === 'admin' ? <ShieldCheck className="h-4 w-4 text-[#1f5a24]" /> : <User className="h-4 w-4 text-[#1f5a24]" />}
              <span className="hidden sm:inline">{user ? (user.role === 'admin' ? 'Admin' : user.name.split(' ')[0]) : 'Login'}</span>
            </a>
            <a href="#/shop" onClick={go('shop')} className="inline-flex h-10 items-center whitespace-nowrap rounded-full bg-[#1f5a24] px-3.5 text-[0.82rem] font-bold text-white hover:bg-[#2a6e2f] sm:px-4 sm:text-sm">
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
      <Menu open={menu} onClose={() => setMenu(false)} />
    </>
  )
}
