import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { INGREDIENTS } from '../config/site'
import { scene, setTrack } from '../store/scene'
import SplitReveal from '../components/SplitReveal'
import { gsap, ScrollTrigger } from '../lib/scroll'

const SEG_COLORS = ['#193D2D', '#78977B', '#5a8a63', '#7aa86e', '#9cc283', '#DCE6D6', '#cfe3b8', '#e2eed4']

export default function Ingredients() {
  const [active, setActive] = useState('satpodina')
  const [hover, setHover] = useState(null)
  const root = useRef()
  const grid = useRef()
  const stage = useRef()
  const items = useRef({})
  const pathRef = useRef()
  const dotRef = useRef()
  const fromScroll = useRef(false)

  const select = useCallback((k) => {
    scene.ingredient = k
    setActive(k)
  }, [])

  // fine connecting line from the list item to the focused 3D ingredient
  // (anchor is projected from the 3D scene every frame)
  useEffect(() => {
    let raf
    let drawn = null
    const loop = () => {
      raf = requestAnimationFrame(loop)
      const g = grid.current?.getBoundingClientRect()
      const it = items.current[active]?.getBoundingClientRect()
      const an = scene.ingAnchor
      if (!g || !it || !an || !pathRef.current || g.bottom < 0 || g.top > innerHeight) return
      const sx = it.right - g.left + 8
      const sy = it.top + it.height / 2 - g.top
      const ex = an.x - g.left
      const ey = an.y - g.top
      const mx = (sx + ex) / 2
      pathRef.current.setAttribute('d', `M${sx} ${sy} C ${mx} ${sy}, ${mx} ${ey}, ${ex} ${ey}`)
      dotRef.current.setAttribute('cx', ex)
      dotRef.current.setAttribute('cy', ey)
      if (drawn !== active) {
        drawn = active
        const len = pathRef.current.getTotalLength()
        gsap.fromTo(pathRef.current, { strokeDasharray: len, strokeDashoffset: len }, { strokeDashoffset: 0, duration: 0.9, ease: 'power2.out' })
      }
    }
    loop()
    return () => cancelAnimationFrame(raf)
  }, [active])

  useLayoutEffect(() => {
    const mm = gsap.matchMedia()
    const ctx = gsap.context(() => {
      // animated percentages
      gsap.utils.toArray('.pct').forEach((el) => {
        const target = Number(el.dataset.v)
        const o = { v: 0 }
        gsap.to(o, {
          v: target,
          duration: 1.6,
          ease: 'power2.out',
          scrollTrigger: { trigger: el, start: 'top 90%' },
          onUpdate: () => (el.textContent = Math.round(o.v) + '%'),
        })
      })
      gsap.fromTo('.ing-row', { x: -30, opacity: 0 }, { x: 0, opacity: 1, stagger: 0.06, duration: 0.8, ease: 'power3.out', scrollTrigger: { trigger: grid.current, start: 'top 75%' } })
      gsap.fromTo('.seg', { scaleX: 0 }, { scaleX: 1, stagger: 0.05, duration: 1, ease: 'expo.out', transformOrigin: 'left', scrollTrigger: { trigger: '.segbar', start: 'top 90%' } })

      // desktop: pin and let scroll walk through ingredients
      mm.add('(min-width: 1024px)', () => {
          ScrollTrigger.create({
            trigger: root.current,
            start: 'top top',
            end: '+=220%',
            pin: true,
            onUpdate: (s) => {
              const i = Math.min(INGREDIENTS.length - 1, Math.floor(s.progress * INGREDIENTS.length))
              const k = INGREDIENTS[i].key
              if (scene.ingredient !== k) {
                fromScroll.current = true
                select(k)
              }
            },
          })
      })
    }, root)
    return () => {
      mm.revert()
      ctx.revert()
    }
  }, [select])

  const cur = INGREDIENTS.find((i) => i.key === active)

  return (
    <section id="ingredients" ref={root} data-dark="false" className="relative overflow-hidden bg-mint lg:h-[100svh]">
      <div className="mx-auto flex h-full max-w-[1400px] flex-col px-6 py-24 md:px-10 lg:py-0 lg:pt-28">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <SplitReveal text={'The power of nature.\nIn every detail.'} weight stagger={0.018} className="display vskew text-[clamp(2.4rem,5vw,4.8rem)] uppercase leading-[0.95] tracking-[-0.02em] text-forest" lineClass="[&:nth-child(2)]:italic [&:nth-child(2)]:text-botanical" />
          <p className="max-w-xs text-sm text-ink/60">Select an ingredient — or keep scrolling — to explore the blend.</p>
        </div>

        <div ref={grid} className="relative mt-10 grid flex-1 grid-cols-1 gap-8 lg:mt-6 lg:grid-cols-[minmax(260px,0.9fr)_1.3fr_minmax(260px,0.9fr)] lg:items-center lg:gap-6 lg:pb-10">
          {/* connector */}
          <svg className="pointer-events-none absolute inset-0 hidden h-full w-full lg:block" aria-hidden="true">
            <path ref={pathRef} fill="none" stroke="#193D2D" strokeWidth="1" opacity="0.5" />
            <circle ref={dotRef} r="4" fill="#193D2D" />
          </svg>

          {/* list */}
          <ul className="relative z-10 order-2 lg:order-1" role="listbox" aria-label="Ingredients">
            {INGREDIENTS.map((ing) => {
              const on = ing.key === active
              return (
                <li key={ing.key} className="ing-row" ref={(el) => (items.current[ing.key] = el)}>
                  <button
                    role="option"
                    aria-selected={on}
                    onClick={() => select(ing.key)}
                    onMouseEnter={() => setHover(ing.key)}
                    onMouseLeave={() => setHover(null)}
                    onFocus={() => setHover(ing.key)}
                    onBlur={() => setHover(null)}
                    className={`group flex w-full items-baseline justify-between gap-4 border-b border-forest/10 py-2.5 text-left transition-colors ${on ? 'text-forest' : 'text-ink/55 hover:text-forest'}`}
                  >
                    <span className="flex items-baseline gap-3">
                      <span className={`h-1.5 w-1.5 shrink-0 translate-y-[-2px] rounded-full transition-all ${on ? 'scale-150 bg-forest' : 'bg-forest/25'}`} />
                      <span className={`font-serif text-[1.35rem] leading-none transition-all ${on ? 'font-semibold' : ''}`}>{ing.name}</span>
                    </span>
                    <span className="font-sans text-sm font-semibold tabular-nums">{ing.pct != null ? <span className="pct" data-v={ing.pct}>0%</span> : ing.qs}</span>
                  </button>
                  <AnimatePresence>
                    {hover === ing.key && (
                      <motion.p initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden pl-5 text-xs leading-relaxed text-ink/60">
                        <span className="block py-2">
                          <span className="font-semibold text-forest">{ing.aka}.</span> {ing.about}
                        </span>
                      </motion.p>
                    )}
                  </AnimatePresence>
                </li>
              )
            })}
          </ul>

          {/* 3D botanical arrangement */}
          <div className="relative order-1 lg:order-2">
            <div ref={stage} className="relative mx-auto aspect-square w-full max-w-[560px] lg:max-h-[62svh] lg:w-auto">
              <div ref={setTrack('ingredients')} className="absolute inset-0" />
            </div>
          </div>

          {/* detail */}
          <div className="relative z-10 order-3">
            <AnimatePresence mode="wait">
              <motion.div key={cur.key} initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -16 }} transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }} className="border-t border-charcoal/15 pt-6">
                <div className="flex items-end justify-between gap-3">
                  <p className="text-[0.62rem] font-semibold uppercase tracking-[0.3em] text-charcoal/50">{cur.aka}</p>
                  <Kinetic value={cur.pct} qs={cur.qs} />
                </div>
                <SplitReveal as="p" text={cur.name} play stagger={0.02} className="display mt-3 text-4xl italic text-charcoal" />
                <p className="mt-3 text-sm leading-relaxed text-charcoal/60">{cur.about}</p>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        {/* composition bar */}
        <div className="segbar relative z-10 mb-0 flex h-2 w-full overflow-hidden rounded-full bg-white/60 lg:mb-10" aria-hidden="true">
          {INGREDIENTS.filter((i) => i.pct).map((i, n) => (
            <button
              key={i.key}
              tabIndex={-1}
              onClick={() => select(i.key)}
              className={`seg h-full transition-opacity ${active === i.key ? 'opacity-100' : 'opacity-60 hover:opacity-90'}`}
              style={{ width: `${i.pct}%`, background: SEG_COLORS[n] }}
            />
          ))}
        </div>
      </div>
    </section>
  )
}

// Kinetic percentage: counts up with a weight + scale swell
function Kinetic({ value, qs }) {
  const ref = useRef()
  useEffect(() => {
    if (value == null) return
    const o = { v: 0, w: 300 }
    const tw = gsap.to(o, {
      v: value,
      w: 600,
      duration: 1.2,
      ease: 'power3.out',
      onUpdate: () => {
        if (!ref.current) return
        ref.current.textContent = Math.round(o.v) + '%'
        ref.current.style.fontVariationSettings = `'wght' ${Math.round(o.w)}`
      },
    })
    return () => tw.kill()
  }, [value])
  return (
    <motion.p initial={{ scale: 1.4, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }} className="display origin-right text-[4.2rem] leading-none tabular-nums text-forest lg:text-[5rem]">
      <span ref={ref}>{value != null ? '0%' : qs}</span>
    </motion.p>
  )
}
