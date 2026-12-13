import { lazy, Suspense, useEffect, useState } from 'react'
import { CartProvider } from './store/cart'
import { initScroll } from './lib/scroll'
import { initMotion } from './lib/motion'
import Cursor from './components/Cursor'
import PageWipe from './components/PageWipe'
import Header from './components/Header'
import CartDrawer from './components/CartDrawer'
import MobileNav from './components/MobileNav'
import Hero from './sections/Hero'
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
  )
}
