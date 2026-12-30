import { Children, useEffect, useRef, useState } from 'react'

// A row that scrolls sideways on small screens and moves on to the next card by itself.
// - It only auto-plays while it can actually scroll, so on wider screens it stays a normal grid.
// - It pauses while being touched, while off-screen, in a hidden tab, and with reduced motion.
// `className` sets the wide-screen layout; `item` sets each card's width on small screens.
// distance (px) from a card's left edge to where it would snap
const offset = (el, k) => k.getBoundingClientRect().left - el.getBoundingClientRect().left - (parseFloat(getComputedStyle(el).scrollPaddingLeft) || 0)
const snapTo = (el, k) => el.scrollTo({ left: el.scrollLeft + offset(el, k), behavior: 'smooth' })

export default function AutoRail({ children, className = '', item = 'w-[86%]', interval = 3500, label, dark = true }) {
  const ref = useRef(null)
  const [active, setActive] = useState(0)
  const [scrollable, setScrollable] = useState(false)
  const count = Children.count(children)

  // which card is in view + whether the row scrolls at all
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const measure = () => setScrollable(el.scrollWidth - el.clientWidth > 4)
    const onScroll = () => {
      const kids = [...el.children]
      let best = 0
      kids.forEach((k, i) => {
        if (Math.abs(offset(el, k)) < Math.abs(offset(el, kids[best]))) best = i
      })
      // at the very end the last card may not reach the start edge
      if (el.scrollLeft + el.clientWidth >= el.scrollWidth - 4) best = kids.length - 1
      setActive(best)
    }
    measure()
    const ro = new ResizeObserver(measure)
    ro.observe(el)
    el.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      ro.disconnect()
      el.removeEventListener('scroll', onScroll)
    }
  }, [])

  // autoplay
  useEffect(() => {
    const el = ref.current
    if (!el || !scrollable || count < 2) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    let visible = false
    let held = false
    let resume = 0
    const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting), { threshold: 0.5 })
    io.observe(el)

    const hold = () => {
      held = true
      clearTimeout(resume)
    }
    const release = () => {
      clearTimeout(resume)
      resume = setTimeout(() => (held = false), interval)
    }
    el.addEventListener('pointerdown', hold, { passive: true })
    el.addEventListener('touchstart', hold, { passive: true })
    el.addEventListener('pointerup', release, { passive: true })
    el.addEventListener('touchend', release, { passive: true })

    const tick = setInterval(() => {
      if (!visible || held || document.hidden) return
      const kids = [...el.children]
      const atEnd = el.scrollLeft + el.clientWidth >= el.scrollWidth - 4
      const next = kids.find((k) => offset(el, k) > 4)
      snapTo(el, atEnd || !next ? kids[0] : next)
    }, interval)

    return () => {
      clearInterval(tick)
      clearTimeout(resume)
      io.disconnect()
      el.removeEventListener('pointerdown', hold)
      el.removeEventListener('touchstart', hold)
      el.removeEventListener('pointerup', release)
      el.removeEventListener('touchend', release)
    }
  }, [scrollable, count, interval])

  const go = (i) => {
    const el = ref.current
    const k = el?.children[i]
    if (k) snapTo(el, k)
  }

  return (
    <div>
      <div
        ref={ref}
        role="list"
        aria-label={label}
        className={`no-scrollbar -mx-5 flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-px-5 px-5 pb-2 pt-3 ${className}`}
      >
        {Children.map(children, (c) => (
          <div role="listitem" className={`shrink-0 snap-start ${item}`}>
            {c}
          </div>
        ))}
      </div>
      {scrollable && count > 1 && (
        <div className="mt-4 flex justify-center gap-2" aria-hidden="true">
          {Array.from({ length: count }, (_, i) => (
            <button
              key={i}
              tabIndex={-1}
              onClick={() => go(i)}
              className={`h-2 rounded-full transition-all duration-300 ${i === active ? 'w-6' : 'w-2'} ${dark ? (i === active ? 'bg-[#f3dc8f]' : 'bg-white/35') : i === active ? 'bg-[#1f5a24]' : 'bg-[#1f5a24]/30'}`}
            />
          ))}
        </div>
      )}
    </div>
  )
}
