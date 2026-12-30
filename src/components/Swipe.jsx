import { Children, useEffect, useRef, useState } from 'react'

// Phones: a horizontal swipe row with dots. Tablets/desktop: a normal grid (gridClass).
export default function Swipe({ children, gridClass = 'md:grid-cols-3', item = 'w-[80%]', label }) {
  const track = useRef()
  const [idx, setIdx] = useState(0)
  const n = Children.count(children)

  useEffect(() => {
    const el = track.current
    const on = () => {
      const w = el.firstElementChild?.offsetWidth || 1
      setIdx(Math.min(n - 1, Math.round(el.scrollLeft / (w + 16))))
    }
    el.addEventListener('scroll', on, { passive: true })
    return () => el.removeEventListener('scroll', on)
  }, [n])

  const go = (i) => {
    const el = track.current
    const c = el.children[i]
    if (c) el.scrollTo({ left: c.offsetLeft - el.offsetLeft - 20, behavior: 'smooth' })
  }

  return (
    <div className="min-w-0">
      <div ref={track} role="list" aria-label={label} className={`-mx-5 flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-px-5 px-5 pb-2 pt-3 [scrollbar-width:none] md:mx-0 md:grid md:gap-6 md:overflow-visible md:px-0 md:pb-0 md:pt-0 lg:gap-8 [&::-webkit-scrollbar]:hidden ${gridClass}`}>
        {Children.map(children, (c) => (
          <div role="listitem" className={`shrink-0 snap-start md:w-auto ${item}`}>
            {c}
          </div>
        ))}
      </div>
      {n > 1 && (
        <div className="mt-4 flex justify-center gap-2 md:hidden">
          {Array.from({ length: n }, (_, i) => (
            <button key={i} onClick={() => go(i)} aria-label={`Show item ${i + 1}`} className={`h-2 rounded-full transition-all ${i === idx ? 'w-6 bg-[#f3dc8f]' : 'w-2 bg-current opacity-40'}`} />
          ))}
        </div>
      )}
    </div>
  )
}
