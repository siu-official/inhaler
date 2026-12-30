// Native scrolling helpers (no scroll-jacking).
import { onPage } from './router'

const HEADER = 72
const PAGE_IDS = ['shop', 'about', 'contact']
const reduced = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

function scrollNow(id, smooth = true) {
  const el = id === 'home' ? null : document.getElementById(id)
  const top = el ? el.getBoundingClientRect().top + window.scrollY - HEADER : 0
  window.scrollTo({ top, behavior: smooth && !reduced() ? 'smooth' : 'auto' })
}

// Scroll to a home-page section; if another page is open, go back home first.
export function scrollToId(id) {
  // bulk orders sit on the Contact page
  if (id === 'bulk') {
    window.location.hash = '/contact?bulk'
    return
  }
  // shop, about and contact are their own pages
  if (PAGE_IDS.includes(id)) {
    if (window.location.hash !== `#/${id}`) window.location.hash = `/${id}`
    else window.scrollTo({ top: 0, behavior: 'smooth' })
    return
  }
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
