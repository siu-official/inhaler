import { lazy, Suspense, useEffect } from 'react'
import { LazyMotion } from 'framer-motion'
import { AuthProvider } from './store/auth'
import { CartProvider } from './store/cart'
import { usePage } from './lib/router'
import { useReveal } from './lib/reveal'
import { scrollToId } from './lib/scroll'
import Header from './components/Header'
import CartDrawer from './components/CartDrawer'
import MobileNav from './components/MobileNav'
import Hero from './sections/Hero'
import Ticker from './sections/Ticker'
import Film from './sections/Film'
import Reviews from './sections/Reviews'
import Shop from './sections/Shop'
import ShopCta from './sections/ShopCta'
import Footer from './sections/Footer'

// Motion is only used for the menu and bag drawer; its features load in a small separate chunk.
const motionFeatures = () => import('./lib/motionFeatures').then((m) => m.default)

// Separate pages load on demand.
const PAGE = {
  shop: lazy(() => import('./pages/ShopPage')),
  about: lazy(() => import('./pages/AboutPage')),
  contact: lazy(() => import('./pages/ContactPage')),
  login: lazy(() => import('./pages/LoginPage')),
  dashboard: lazy(() => import('./pages/UserDashboard')),
  admin: lazy(() => import('./pages/AdminDashboard')),
  privacy: lazy(() => import('./pages/Legal')),
  shipping: lazy(() => import('./pages/Legal')),
  returns: lazy(() => import('./pages/Legal')),
  terms: lazy(() => import('./pages/Legal')),
}

function Home() {
  return (
    <main>
      <Hero />
      <Ticker />
      <Film />
      <Reviews />
      <Shop />
      <ShopCta />
    </main>
  )
}

export default function App() {
  const page = usePage()
  useReveal()

  // new page: start at the top; back home with "#section": jump to that section
  useEffect(() => {
    if (page !== 'home') {
      window.scrollTo(0, 0)
      return
    }
    const id = window.location.hash.slice(1)
    if (!id) return
    requestAnimationFrame(() => scrollToId(id))
  }, [page])

  // a link to the page you're already on goes back to its top
  useEffect(() => {
    const onClick = (e) => {
      const a = e.target.closest?.('a[href^="#/"]')
      if (a && a.getAttribute('href') === window.location.hash) {
        e.preventDefault()
        const el = a.getAttribute('href').includes('?bulk') && document.getElementById('bulk')
        window.scrollTo({ top: el ? el.getBoundingClientRect().top + window.scrollY - 64 : 0, behavior: 'smooth' })
      }
    }
    document.addEventListener('click', onClick)
    return () => document.removeEventListener('click', onClick)
  }, [])

  const Page = PAGE[page]
  return (
    <LazyMotion features={motionFeatures} strict>
      <AuthProvider>
        <CartProvider>
          <Header page={page} />
          {Page ? (
            <Suspense fallback={<main className="min-h-screen bg-[#F5F3EB]" />}>
              <Page page={page} />
            </Suspense>
          ) : (
            <Home />
          )}
          <Footer page={page} />
          <MobileNav page={page} />
          <CartDrawer />
        </CartProvider>
      </AuthProvider>
    </LazyMotion>
  )
}
