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
      </ul>
    </nav>
  )
}
