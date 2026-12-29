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
