import { Home, ShieldCheck, Store, User } from 'lucide-react'
import { useAuth } from '../store/useAuth'
import { useCart } from '../store/useCart'
import { scrollToId } from '../lib/scroll'

// Bottom tab bar for phones: Home, Shop, and Account/Login.
export default function MobileNav({ page }) {
  const { user } = useAuth()
  const { open } = useCart()
  const accountId = user ? (user.role === 'admin' ? 'admin' : 'dashboard') : 'login'
  const accountLabel = user ? (user.role === 'admin' ? 'Admin' : 'Account') : 'Login'
  const AccountIcon = user?.role === 'admin' ? ShieldCheck : User

  const tabs = [
    { id: 'home', href: '#home', label: 'Home', icon: Home, on: page === 'home' },
    { id: 'shop', href: '#/shop', label: 'Shop', icon: Store, on: page === 'shop' },
    {
      id: accountId,
      href: `#/${accountId}`,
      label: accountLabel,
      icon: AccountIcon,
      on: page === 'login' || page === 'dashboard' || page === 'admin',
    },
  ]
  return (
    <nav
      aria-label="Mobile"
      className={`fixed inset-x-0 bottom-0 z-[60] border-t border-[#14321c]/10 bg-[#FBF8EF] shadow-[0_-6px_20px_-12px_rgba(20,50,28,0.35)] lg:hidden ${open ? 'hidden' : ''}`}
      style={{ paddingBottom: 'env(safe-area-inset-bottom)' }}
    >
      <ul className="grid grid-cols-3">
        {tabs.map(({ id, href, label, icon: I, on }) => (
          <li key={id}>
            <a
              href={href}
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
      </ul>
    </nav>
  )
}
