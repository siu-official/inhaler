<<<<<<< HEAD
// Native scrolling helpers (no scroll-jacking).
import { onPage } from './router'

const HEADER = 72
const reduced = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

function scrollNow(id, smooth = true) {
  const el = id === 'home' ? null : document.getElementById(id)
  const top = el ? el.getBoundingClientRect().top + window.scrollY - HEADER : 0
  window.scrollTo({ top, behavior: smooth && !reduced() ? 'smooth' : 'auto' })
}

// Scroll to a home-page section; if a separate page is open, go back home first.
export function scrollToId(id) {
  if (onPage()) {
    window.location.hash = id === 'home' ? '' : id
    requestAnimationFrame(() => requestAnimationFrame(() => scrollNow(id, false)))
    return
  }
  scrollNow(id)
}

export function lockScroll(on) {
  document.documentElement.style.overflow = on ? 'hidden' : ''
}
=======
import Lenis from 'lenis'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

let lenis = null
let wipe = null // registered by <PageWipe/>

export function initScroll() {
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  const root = document.documentElement
  let vel = 0
  const tick = (t) => {
    lenis?.raf(t * 1000)
    vel *= 0.9 // decay for the velocity skew
    root.style.setProperty('--vel', vel.toFixed(2))
  }
  if (!reduced) {
    lenis = new Lenis({ duration: 1.15, smoothWheel: true, wheelMultiplier: 0.9 })
    lenis.on('scroll', (e) => {
      ScrollTrigger.update()
      vel = Math.max(-40, Math.min(40, e.velocity))
    })
    gsap.ticker.add(tick)
    gsap.ticker.lagSmoothing(0)
  }
  const refresh = () => ScrollTrigger.refresh()
  window.addEventListener('load', refresh)
  document.fonts?.ready.then(refresh)
  return () => {
    window.removeEventListener('load', refresh)
    gsap.ticker.remove(tick)
    lenis?.destroy()
    lenis = null
  }
}

const jump = (el) => {
  if (lenis) lenis.scrollTo(el, { immediate: true, force: true })
  else el.scrollIntoView()
}

// Smooth scroll for short hops, organic page-wipe for long jumps.
export function scrollToId(id, { wipe: useWipe } = {}) {
  const el = document.getElementById(id)
  if (!el) return
  const far = Math.abs(el.getBoundingClientRect().top) > window.innerHeight * 2.5
  if ((useWipe ?? far) && wipe && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    wipe(() => jump(el))
    return
  }
  if (lenis) lenis.scrollTo(el, { offset: 0, duration: 1.6, force: true })
  else el.scrollIntoView({ behavior: 'smooth' })
}

export const registerWipe = (fn) => (wipe = fn)

export const lockScroll = (on) => {
  if (lenis) on ? lenis.stop() : lenis.start()
  document.documentElement.style.overflow = on ? 'hidden' : ''
}

export { gsap, ScrollTrigger }
>>>>>>> bf5a5a1d1262c331567778619f317beb6613b9e3
