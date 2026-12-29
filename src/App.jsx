<<<<<<< HEAD
import { lazy, Suspense, useEffect } from 'react'
import { LazyMotion } from 'framer-motion'
import { CartProvider } from './store/cart'
import { usePage } from './lib/router'
import { useReveal } from './lib/reveal'
=======
import { lazy, Suspense, useEffect, useState } from 'react'
import { CartProvider } from './store/cart'
import { initScroll } from './lib/scroll'
import { initMotion } from './lib/motion'
import Cursor from './components/Cursor'
import PageWipe from './components/PageWipe'
>>>>>>> bf5a5a1d1262c331567778619f317beb6613b9e3
import Header from './components/Header'
import CartDrawer from './components/CartDrawer'
import MobileNav from './components/MobileNav'
import Hero from './sections/Hero'
<<<<<<< HEAD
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
  )
}
