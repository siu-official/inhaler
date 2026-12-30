<<<<<<< HEAD
=======
<<<<<<< HEAD
>>>>>>> 96e8b31a3527d9564e553b4b5114b649fdf01a3c
import { lazy, Suspense, useEffect } from 'react'
import { LazyMotion } from 'framer-motion'
import { CartProvider } from './store/cart'
import { usePage } from './lib/router'
import { useReveal } from './lib/reveal'
<<<<<<< HEAD
import { scrollToId } from './lib/scroll'
=======
=======
import { lazy, Suspense, useEffect, useState } from 'react'
import { CartProvider } from './store/cart'
import { initScroll } from './lib/scroll'
import { initMotion } from './lib/motion'
import Cursor from './components/Cursor'
import PageWipe from './components/PageWipe'
>>>>>>> bf5a5a1d1262c331567778619f317beb6613b9e3
>>>>>>> 96e8b31a3527d9564e553b4b5114b649fdf01a3c
import Header from './components/Header'
import CartDrawer from './components/CartDrawer'
import MobileNav from './components/MobileNav'
import Hero from './sections/Hero'
<<<<<<< HEAD
import Ticker from './sections/Ticker'
import Features from './sections/Features'
import BeforeAfter from './sections/BeforeAfter'
import HowTo from './sections/HowTo'
import Film from './sections/Film'
import Reviews from './sections/Reviews'
import ShopCta from './sections/ShopCta'
=======
<<<<<<< HEAD
import Ticker from './sections/Ticker'
import Features from './sections/Features'
import Film from './sections/Film'
import HowTo from './sections/HowTo'
import BeforeAfter from './sections/BeforeAfter'
import Reviews from './sections/Reviews'
import Shop from './sections/Shop'
import BulkBand from './sections/BulkBand'
>>>>>>> 96e8b31a3527d9564e553b4b5114b649fdf01a3c
import Footer from './sections/Footer'

// Motion is only used for the menu and bag drawer; its features load in a small separate chunk.
const motionFeatures = () => import('./lib/motionFeatures').then((m) => m.default)

// Separate pages load on demand.
const PAGE = {
<<<<<<< HEAD
  shop: lazy(() => import('./pages/ShopPage')),
  about: lazy(() => import('./pages/AboutPage')),
  contact: lazy(() => import('./pages/ContactPage')),
=======
  about: lazy(() => import('./pages/About')),
  journal: lazy(() => import('./pages/Journal')),
  contact: lazy(() => import('./pages/Contact')),
  bulk: lazy(() => import('./pages/Bulk')),
>>>>>>> 96e8b31a3527d9564e553b4b5114b649fdf01a3c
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
<<<<<<< HEAD
      <BeforeAfter />
      <HowTo />
      <Film />
      <Reviews />
      <ShopCta />
=======
      <Film />
      <HowTo />
      <BeforeAfter />
      <Reviews />
      <Shop />
      <BulkBand />
>>>>>>> 96e8b31a3527d9564e553b4b5114b649fdf01a3c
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
<<<<<<< HEAD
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

=======
    requestAnimationFrame(() => {
      const el = document.getElementById(id)
      if (el) window.scrollTo(0, el.getBoundingClientRect().top + window.scrollY - 72)
    })
  }, [page])

>>>>>>> 96e8b31a3527d9564e553b4b5114b649fdf01a3c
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
<<<<<<< HEAD
        <MobileNav page={page} />
        <CartDrawer />
      </CartProvider>
    </LazyMotion>
=======
        <MobileNav />
        <CartDrawer />
      </CartProvider>
    </LazyMotion>
=======
import Tunnel from './sections/Tunnel'
import Film from './sections/Film'
import Benefits from './sections/Benefits'
import Ingredients from './sections/Ingredients'
import Moments from './sections/Moments'
import Shop from './sections/Shop'
import Footer from './sections/Footer'

// Heavy 3D (three.js, R3F, drei) is split out and loaded after first paint.
const Experience = lazy(() => import('./three/Experience'))

const webgl = () => {
  try {
    const c = document.createElement('canvas')
    return !!(window.WebGL2RenderingContext && c.getContext('webgl2'))
  } catch {
    return false
  }
}

export default function App() {
  const [load3D, setLoad3D] = useState(false)

  useEffect(() => initScroll(), [])
  useEffect(() => initMotion(), [])
  useEffect(() => {
    if (!webgl()) return
    const start = () => setLoad3D(true)
    const id = 'requestIdleCallback' in window ? requestIdleCallback(start, { timeout: 600 }) : setTimeout(start, 200)
    return () => ('cancelIdleCallback' in window ? cancelIdleCallback(id) : clearTimeout(id))
  }, [])

  return (
    <CartProvider>
      <Header />
      <main>
        <Hero />
        <Tunnel />
        <Moments />
        <Benefits />
        <Ingredients />
        <Film />
        <Shop />
      </main>
      <Footer />
      <MobileNav />
      <PageWipe />
      <Cursor />
      {/* water-ripple distortion used by .ripple-hover */}
      <svg width="0" height="0" className="absolute" aria-hidden="true">
        <filter id="ripple">
          <feTurbulence type="fractalNoise" baseFrequency="0.012 0.03" numOctaves="2" seed="3" result="n">
            <animate attributeName="baseFrequency" dur="6s" values="0.012 0.03;0.018 0.05;0.012 0.03" repeatCount="indefinite" />
          </feTurbulence>
          <feDisplacementMap in="SourceGraphic" in2="n" scale="12" xChannelSelector="R" yChannelSelector="G" />
        </filter>
      </svg>
      <CartDrawer />
      {load3D && (
        <Suspense fallback={null}>
          <Experience />
        </Suspense>
      )}
    </CartProvider>
>>>>>>> bf5a5a1d1262c331567778619f317beb6613b9e3
>>>>>>> 96e8b31a3527d9564e553b4b5114b649fdf01a3c
  )
}
