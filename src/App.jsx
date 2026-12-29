import { lazy, Suspense, useEffect } from 'react'
import { LazyMotion } from 'framer-motion'
import { CartProvider } from './store/cart'
import { usePage } from './lib/router'
import { useReveal } from './lib/reveal'
import Header from './components/Header'
import CartDrawer from './components/CartDrawer'
import MobileNav from './components/MobileNav'
import Hero from './sections/Hero'
import Ticker from './sections/Ticker'
import Features from './sections/Features'
import Film from './sections/Film'
import HowTo from './sections/HowTo'
import BeforeAfter from './sections/BeforeAfter'
import Reviews from './sections/Reviews'
import Shop from './sections/Shop'
import BulkBand from './sections/BulkBand'
import Footer from './sections/Footer'

// Motion is only used for the menu and bag drawer; its features load in a small separate chunk.
const motionFeatures = () => import('./lib/motionFeatures').then((m) => m.default)

// Separate pages load on demand.
const PAGE = {
  about: lazy(() => import('./pages/About')),
  journal: lazy(() => import('./pages/Journal')),
  contact: lazy(() => import('./pages/Contact')),
  bulk: lazy(() => import('./pages/Bulk')),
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
      <Features />
      <Film />
      <HowTo />
      <BeforeAfter />
      <Reviews />
      <Shop />
      <BulkBand />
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
    requestAnimationFrame(() => {
      const el = document.getElementById(id)
      if (el) window.scrollTo(0, el.getBoundingClientRect().top + window.scrollY - 72)
    })
  }, [page])

  const Page = PAGE[page]
  return (
    <LazyMotion features={motionFeatures} strict>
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
        <MobileNav />
        <CartDrawer />
      </CartProvider>
    </LazyMotion>
  )
}
