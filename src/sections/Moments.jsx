import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { BookOpen, Dumbbell, Laptop, Moon, Plane, TrainFront, Users } from 'lucide-react'
import { MOMENTS, PRODUCTS } from '../config/site'
import { scene, setTrack, subscribe } from '../store/scene'
import { ScrollTrigger } from '../lib/scroll'

const ICONS = { Laptop, BookOpen, TrainFront, Plane, Dumbbell, Moon, Users }
const N = MOMENTS.length
const ease = [0.22, 1, 0.36, 1]
const STEP = 24 // degrees between words on the wheel

// studio backdrop per moment — light only
const TONES = {
  work: ['#ffffff', '#F5F3EB', '#E6E3D8'],
  study: ['#fffaf1', '#F3EEE2', '#E4DDCD'],
  commute: ['#F2F5EF', '#DCE6D6', '#C9D6C4'],
  travel: ['#EEF3EC', '#DCE6D6', '#CBD8C6'],
  gym: ['#ffffff', '#EEF1EA', '#DCE2D6'],
  night: ['#2b4a3a', '#193D2D', '#101c15'],
  social: ['#fff8f0', '#F5F0E6', '#E8DFD0'],
}
const bg = (k) => `radial-gradient(70% 60% at 50% 36%, ${TONES[k][0]}, ${TONES[k][1]} 55%, ${TONES[k][2]})`

export default function Moments() {
  const root = useRef()
  const wheel = useRef([])
  const tones = useRef([])
  const bar = useRef()
  const [i, setI] = useState(0)
  const [ready, setReady] = useState(scene.ready)
  const m = MOMENTS[i]
  const Icon = ICONS[m.icon]

  useEffect(() => subscribe(() => setReady(scene.ready)), [])

  useLayoutEffect(() => {
    let cur = 0
    const apply = (prog) => {
      const P = prog * (N - 1)
      scene.momentP = P
      // the 3D word wheel
      wheel.current.forEach((el, k) => {
        if (!el) return
        const d = (k % N) - P
        const a = Math.max(-90, Math.min(90, d * STEP))
        el.style.transform = `translate3d(0,-50%,0) rotateX(${-a}deg) translateZ(var(--r))`
        el.style.opacity = String(Math.max(0, 1 - Math.abs(d) * 0.34))
        el.style.fontVariationSettings = `'wght' ${Math.round(600 - Math.min(1, Math.abs(d)) * 240)}`
      })
      // backdrop crossfade
      tones.current.forEach((el, k) => el && (el.style.opacity = String(Math.max(0, 1 - Math.abs(P - k)))))
      if (bar.current) bar.current.style.transform = `scaleY(${prog})`
      const n = Math.round(P)
      if (n !== cur) {
        cur = n
        scene.moment = n
        setI(n)
        root.current.dataset.dark = String(!!MOMENTS[n].dark)
      }
    }
    apply(0)
    const st = ScrollTrigger.create({ trigger: root.current, start: 'top top', end: 'bottom bottom', scrub: 0.6, onUpdate: (s) => apply(s.progress) })
    return () => st.kill()
  }, [])

  const jump = (k) => {
    const top = root.current.getBoundingClientRect().top + window.scrollY
    const span = root.current.offsetHeight - window.innerHeight
    window.scrollTo({ top: top + (span * k) / (N - 1), behavior: 'smooth' })
  }

  const dark = !!m.dark
  return (
    <section id="moments" ref={root} data-dark="false" className="relative h-[460vh] bg-ivory" aria-label="Find your moments">
      <div className="sticky top-0 flex h-[100svh] flex-col overflow-hidden">
        <div className="mx-auto grid h-full w-full max-w-[1400px] grid-rows-[auto_1fr_auto] gap-4 px-6 pb-24 pt-[5.5rem] lg:grid-cols-[0.95fr_1.05fr] lg:grid-rows-1 lg:gap-14 lg:px-10 lg:pb-10 lg:pt-28">
          {/* LEFT — heading + rolling word wheel */}
          <div className="relative flex min-h-0 flex-col lg:order-1">
            <div className="flex items-end justify-between border-b border-charcoal/10 pb-4">
              <div>
                <p className="text-[0.65rem] font-semibold uppercase tracking-[0.32em] text-charcoal/50">Seven moments</p>
                <h2 className="display mt-2 text-[clamp(2rem,4vw,3.6rem)] leading-none tracking-[-0.015em] text-charcoal">Find your moments</h2>
              </div>
              <p className="pb-1 text-xs tabular-nums tracking-[0.2em] text-charcoal/50">
                <span className="inline-block w-5 overflow-hidden align-bottom">
                  <AnimatePresence mode="popLayout" initial={false}>
                    <motion.span key={i} className="inline-block" initial={{ y: '100%' }} animate={{ y: 0 }} exit={{ y: '-100%' }} transition={{ duration: 0.45, ease }}>
                      {String(i + 1).padStart(2, '0')}
                    </motion.span>
                  </AnimatePresence>
                </span>
                / {String(N).padStart(2, '0')}
              </p>
            </div>

            {/* wheel (desktop shows it large; mobile shows it below the frame) */}
            <div className="relative hidden flex-1 [perspective:1100px] lg:block [--r:15rem]" role="tablist" aria-label="Moments">
              <div className="pointer-events-none absolute inset-x-0 top-1/2 h-px -translate-y-[2.4rem] bg-charcoal/10" />
              <div className="pointer-events-none absolute inset-x-0 top-1/2 h-px translate-y-[2.4rem] bg-charcoal/10" />
              <div className="absolute inset-0 [transform-style:preserve-3d]" style={{ transform: 'translateZ(calc(var(--r) * -1))' }}>
                {MOMENTS.map((x, k) => (
                  <button
                    key={x.key}
                    ref={(el) => (wheel.current[k] = el)}
                    role="tab"
                    aria-selected={k === i}
                    onClick={() => jump(k)}
                    className="display absolute inset-x-0 top-1/2 flex items-baseline gap-5 text-left text-[clamp(2.4rem,3.6vw,3.6rem)] leading-none text-charcoal [backface-visibility:hidden] [transform-origin:50%_50%]"
                  >
                    <span className="w-8 font-sans text-[0.65rem] tabular-nums tracking-[0.15em] text-charcoal/40">{String(k + 1).padStart(2, '0')}</span>
                    {x.title}
                  </button>
                ))}
              </div>
              {/* fades at the wheel's edges */}
              <div className="pointer-events-none absolute inset-x-0 top-0 h-1/4 bg-gradient-to-b from-ivory to-transparent" />
              <div className="pointer-events-none absolute inset-x-0 bottom-0 h-1/4 bg-gradient-to-t from-ivory to-transparent" />
            </div>

            <AnimatePresence mode="wait">
              <motion.p key={m.key} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.5, ease }} className="hidden max-w-md items-center gap-3 border-t border-charcoal/10 pt-5 text-[0.95rem] leading-relaxed text-charcoal/65 lg:flex">
                <Icon className="h-4 w-4 shrink-0 text-forest" strokeWidth={1.4} />
                {m.copy}
              </motion.p>
            </AnimatePresence>
          </div>

          {/* RIGHT — studio frame, camera orbits the product per moment */}
          <div className="relative min-h-0 lg:order-2">
            <div className="relative h-full overflow-hidden rounded-[6px]">
              {MOMENTS.map((x, k) => (
                <div key={x.key} ref={(el) => (tones.current[k] = el)} className="absolute inset-0" style={{ background: bg(x.key), opacity: k === 0 ? 1 : 0 }} />
              ))}
              <div className={`absolute inset-x-0 bottom-0 h-[34%] transition-[background] duration-1000 ${dark ? 'bg-[linear-gradient(180deg,rgba(16,28,21,0),#0c1610)]' : 'bg-[linear-gradient(180deg,rgba(0,0,0,0),rgba(23,35,28,0.06))]'}`} />
              <div ref={setTrack('moments')} className="absolute inset-0" />
              {!ready && <img src={PRODUCTS[0].image} alt="" className="absolute left-1/2 top-1/2 h-[58%] w-auto -translate-x-1/2 -translate-y-1/2 drop-shadow-[0_30px_30px_rgba(0,0,0,0.2)]" />}

              {/* vertical progress */}
              <div className={`absolute right-5 top-5 h-20 w-px ${dark ? 'bg-ivory/20' : 'bg-charcoal/15'}`}>
                <div ref={bar} className={`h-full w-full origin-top ${dark ? 'bg-ivory' : 'bg-charcoal'}`} style={{ transform: 'scaleY(0)' }} />
              </div>

              <div className={`absolute inset-x-5 bottom-5 transition-colors duration-700 lg:inset-x-7 lg:bottom-7 ${dark ? 'text-ivory' : 'text-charcoal'}`}>
                <AnimatePresence mode="wait">
                  <motion.div key={m.key} initial="out" animate="in" exit="gone">
                    <motion.p variants={{ out: { opacity: 0 }, in: { opacity: 1, transition: { duration: 0.5 } }, gone: { opacity: 0, transition: { duration: 0.2 } } }} className={`text-[0.62rem] font-semibold uppercase tracking-[0.3em] ${dark ? 'text-ivory/55' : 'text-charcoal/50'}`}>
                      Moment {String(i + 1).padStart(2, '0')}
                    </motion.p>
                    <p className="display mt-1 overflow-hidden text-3xl italic lg:text-5xl">
                      <motion.span className="inline-block" variants={{ out: { y: '110%' }, in: { y: 0, transition: { duration: 0.8, ease } }, gone: { y: '-110%', transition: { duration: 0.3 } } }}>
                        {m.title}
                      </motion.span>
                    </p>
                    <motion.p variants={{ out: { opacity: 0, y: 8 }, in: { opacity: 1, y: 0, transition: { delay: 0.2, duration: 0.6 } }, gone: { opacity: 0 } }} className={`mt-1 max-w-xs text-sm lg:hidden ${dark ? 'text-ivory/70' : 'text-charcoal/60'}`}>
                      {m.copy}
                    </motion.p>
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
          </div>

          {/* mobile: compact wheel strip */}
          <div className="relative h-24 [perspective:700px] lg:hidden [--r:5rem]" role="tablist" aria-label="Moments">
            <div className="absolute inset-0 [transform-style:preserve-3d]" style={{ transform: 'translateZ(calc(var(--r) * -1))' }}>
              {MOMENTS.map((x, k) => (
                <button
                  key={x.key}
                  ref={(el) => (wheel.current[N + k] = el)}
                  role="tab"
                  aria-selected={k === i}
                  onClick={() => jump(k)}
                  className="display absolute inset-x-0 top-1/2 text-center text-[1.7rem] leading-none text-charcoal [backface-visibility:hidden]"
                >
                  {x.title}
                </button>
              ))}
            </div>
            <div className="pointer-events-none absolute inset-x-0 top-0 h-1/3 bg-gradient-to-b from-ivory to-transparent" />
            <div className="pointer-events-none absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-ivory to-transparent" />
          </div>
        </div>
      </div>
    </section>
  )
}
