import { useLayoutEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import { scene, setTrack } from '../store/scene'
import { ScrollTrigger, scrollToId } from '../lib/scroll'
import SplitReveal from '../components/SplitReveal'

const SCENES = [
  [0.0, 'Out of the dark'],
  [0.12, 'Up close'],
  [0.3, 'The cap lifts'],
  [0.42, 'Every angle'],
  [0.55, 'The botanicals'],
  [0.7, 'Together again'],
  [0.8, 'Settling in'],
  [0.88, 'In the studio'],
]
const ss = (a, b, x) => {
  const t = Math.min(1, Math.max(0, (x - a) / (b - a)))
  return t * t * (3 - 2 * t)
}

export default function Film() {
  const root = useRef()
  const dark = useRef()
  const bar = useRef()
  const [n, setN] = useState(0)
  const [end, setEnd] = useState(false)
  const [light, setLight] = useState(false)

  useLayoutEffect(() => {
    let cn = 0,
      ce = false,
      cl = false
    const apply = (p) => {
      scene.film = p
      // S8: background transitions into a clean product-photography set
      dark.current.style.opacity = String(1 - ss(0.86, 0.97, p))
      bar.current.style.transform = `scaleX(${p})`
      let i = 0
      SCENES.forEach(([s], k) => p >= s && (i = k))
      if (i !== cn) setN((cn = i))
      const e = p > 0.9
      if (e !== ce) setEnd((ce = e))
      const l = p > 0.9
      if (l !== cl) {
        setLight((cl = l))
        root.current.dataset.dark = String(!l)
      }
    }
    apply(0)
    const st = ScrollTrigger.create({ trigger: root.current, start: 'top top', end: 'bottom bottom', scrub: true, onUpdate: (s) => apply(s.progress) })
    return () => st.kill()
  }, [])

  return (
    <section id="film" ref={root} data-dark="true" className="relative h-[640vh]" aria-label="Product film">
      <div className="sticky top-0 h-[100svh] overflow-hidden">
        {/* studio set underneath, darkness on top */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_42%,#ffffff_0%,#F5F3EB_45%,#e3e6d8_100%)]" />
        <div ref={dark} className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_45%,#16382a_0%,#0a1c13_55%,#030a06_100%)]">
          <div className="grain absolute inset-0" />
        </div>
        <div ref={setTrack('film')} className="absolute inset-0" />

        {/* timecode */}
        <div className={`absolute left-6 top-24 z-10 transition-colors duration-700 lg:left-10 lg:top-28 ${light ? 'text-forest' : 'text-ivory'}`}>
          <p className={`text-[0.65rem] font-semibold uppercase tracking-[0.3em] ${light ? 'text-botanical' : 'text-lime/80'}`}>The Film</p>
          <AnimatePresence mode="wait">
            <motion.div key={n} initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.45 }} className="mt-2 flex items-baseline gap-3">
              <span className="font-sans text-xs tabular-nums opacity-60">Scene 0{n + 1}</span>
              <span className="display text-2xl italic lg:text-3xl">{SCENES[n][1]}</span>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* final line */}
        <div className="pointer-events-none absolute inset-x-6 top-[17%] z-10 text-center lg:top-[13%]">
          <SplitReveal as="h2" text={'Small in size.\nA fresher experience.'} play={end} stagger={0.02} weight className="display text-[clamp(2.3rem,6vw,6rem)] uppercase leading-[0.92] tracking-[-0.02em] text-forest" lineClass="[&:nth-child(2)]:italic [&:nth-child(2)]:text-botanical" />
        </div>
        <AnimatePresence>
          {end && (
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ delay: 0.6, duration: 0.8 }} className="absolute inset-x-0 bottom-28 z-10 flex justify-center lg:bottom-16">
              <button className="btn btn-primary group" onClick={() => scrollToId('shop')}>
                Pick your pack <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </button>
            </motion.div>
          )}
        </AnimatePresence>

        {/* film strip progress */}
        <div className="absolute inset-x-6 bottom-24 z-10 lg:inset-x-10 lg:bottom-8">
          <div className={`relative h-px ${light ? 'bg-forest/15' : 'bg-ivory/15'}`}>
            <div ref={bar} className={`absolute inset-0 origin-left ${light ? 'bg-forest' : 'bg-lime'}`} style={{ transform: 'scaleX(0)' }} />
            {SCENES.map(([s], k) => (
              <span key={k} className={`absolute -top-1 h-2 w-px ${light ? 'bg-forest/40' : 'bg-ivory/40'}`} style={{ left: `${s * 100}%` }} />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
