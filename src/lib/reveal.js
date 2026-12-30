// Adds the "in" class to [data-reveal] blocks the first time they scroll into view.
// Watches the page for new blocks too (pages load on demand).
import { useEffect } from 'react'

export function useReveal() {
  useEffect(() => {
    if (!('IntersectionObserver' in window)) {
      document.documentElement.classList.remove('js')
      return
    }
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (!e.isIntersecting) return
          e.target.classList.add('in')
          io.unobserve(e.target)
        }),
      { rootMargin: '0px 0px -10% 0px', threshold: 0 },
    )
    const scan = () => document.querySelectorAll('[data-reveal]:not(.in):not([data-watched])').forEach((el) => {
      el.setAttribute('data-watched', '')
      io.observe(el)
    })
    scan()
    const mo = new MutationObserver(scan)
    mo.observe(document.getElementById('root'), { childList: true, subtree: true })
    return () => {
      io.disconnect()
      mo.disconnect()
    }
  }, [])
}

// Small stagger for items in a row: style={rd(i)}
export const rd = (i, step = 90) => ({ '--rd': `${i * step}ms` })
