<<<<<<< HEAD
import { useEffect, useRef, useState } from 'react'
import { ArrowRight } from 'lucide-react'
import base from '../assets/ing/base.webp'
import heading from '../assets/ing/heading.webp'
import camphor from '../assets/ing/camphor.webp'
import tulsi from '../assets/ing/tulsi.webp'
import cinnamon from '../assets/ing/cinnamon.webp'
import anantmool from '../assets/ing/anantmool.webp'
import curry from '../assets/ing/curry.webp'
import clove from '../assets/ing/clove.webp'
import pepper from '../assets/ing/pepper.webp'
import menthol from '../assets/ing/menthol.webp'
import { scrollToId } from '../lib/scroll'

// The client's ingredients artwork, split into layers: the jar stays put and each
// botanical flies out of the jar to its place, then keeps gently floating.
// Positions are in the original artwork's pixels (1047 × 1502).
const W = 1047
const H = 1502
const JAR = { x: 523, y: 760 } // centre of the jar

// clockwise from the top, so they burst out in a circle
const PIECES = [
  { src: camphor, name: 'Camphor', x: 346, y: 282, w: 172, h: 181 },
  { src: tulsi, name: 'Tulsi', x: 578, y: 250, w: 160, h: 212 },
  { src: cinnamon, name: 'Cinnamon', x: 740, y: 478, w: 210, h: 119 },
  { src: anantmool, name: 'Anantmool', x: 780, y: 626, w: 214, h: 184 },
  { src: curry, name: 'Curry Leaves', x: 785, y: 834, w: 213, h: 188 },
  { src: clove, name: 'Clove', x: 57, y: 842, w: 181, h: 172 },
  { src: pepper, name: 'Black Pepper', x: 46, y: 642, w: 204, h: 163 },
  { src: menthol, name: 'Menthol', x: 114, y: 404, w: 173, h: 194 },
]

const pct = (v, of) => `${(v / of) * 100}%`

export default function Film() {
  const ref = useRef(null)
  const [go, setGo] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setGo(true)
          io.disconnect()
        }
      },
      { threshold: 0.25 },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [])

  return (
    <section id="film" aria-label="Ingredients" className="bg-[#fbf6df] py-10 lg:py-16">
      <div className="mx-auto max-w-[640px] px-5 text-center">
        <div
          ref={ref}
          role="img"
          aria-label="Made with the goodness of essential oils and ancient Indian herbs and crystals: menthol, camphor, tulsi, cinnamon, black pepper, anantmool, clove and curry leaves"
          className={`ing relative mx-auto w-full ${go ? 'ing-go' : ''}`}
          style={{ aspectRatio: `${W} / ${H}` }}
        >
          <img src={base} alt="" loading="lazy" width={W} height={H} className="absolute inset-0 h-full w-full" />

          {/* soft rings rising from the jar */}
          <span className="ing-ring" style={{ left: pct(JAR.x, W), top: pct(JAR.y, H) }} />
          <span className="ing-ring" style={{ left: pct(JAR.x, W), top: pct(JAR.y, H), animationDelay: '1.6s' }} />

          <img
            src={heading}
            alt=""
            loading="lazy"
            className="ing-head absolute"
            style={{ left: pct(162, W), top: pct(114, H), width: pct(720, W) }}
          />

          {PIECES.map((p, i) => (
            <span
              key={p.name}
              className="ing-piece absolute"
              style={{
                left: pct(p.x, W),
                top: pct(p.y, H),
                width: pct(p.w, W),
                // distance back to the jar, in % of the piece's own size
                '--dx': `${((JAR.x - (p.x + p.w / 2)) / p.w) * 100}%`,
                '--dy': `${((JAR.y - (p.y + p.h / 2)) / p.h) * 100}%`,
                '--i': i,
              }}
            >
              <img src={p.src} alt="" loading="lazy" className="ing-bob block w-full" style={{ animationDelay: `${-i * 0.7}s` }} />
            </span>
          ))}
        </div>

        <button data-reveal onClick={() => scrollToId('shop')} className="btn mt-6 h-12 bg-[#14501b] px-7 font-bold text-white hover:bg-[#1d6a25]">
          Shop now <ArrowRight className="h-4 w-4" />
        </button>
=======
<<<<<<< HEAD
import { ArrowRight } from 'lucide-react'
import exploded from '../assets/exploded.webp'
import { ANATOMY } from '../config/site'
import { scrollToId } from '../lib/scroll'
import { SectionHead } from '../components/Section'
import { rd } from '../lib/reveal'

// Where each numbered marker sits on the exploded image (percent of its height).
const MARKS = [12, 21, 36, 74]

// "Inside the jar": exploded view with numbered parts and a matching list.
export default function Film() {
  return (
    <section id="film" className="bg-[#F5F3EB] py-14 lg:py-28">
      <div className="mx-auto max-w-[1100px] px-5 lg:px-8">
        <SectionHead dark={false} eyebrow="Inside the jar" title="Every layer, crafted for freshness" />
        <div className="mt-8 grid grid-cols-[40%_1fr] items-center gap-3 md:grid-cols-[0.9fr_1.1fr] md:gap-10 lg:mt-16 lg:gap-16">
          <div data-reveal className="relative mx-auto w-full max-w-[20rem]">
            <img src={exploded} alt="The INHALE jar taken apart: cap, aroma filter, botanicals and jar" loading="lazy" width="509" height="1149" className="w-full scale-[1.35] sm:scale-100" />
            {MARKS.map((y, i) => (
              <span key={i} aria-hidden="true" className="absolute -left-1 grid h-6 w-6 -translate-y-1/2 place-items-center rounded-full bg-[#14501b] text-xs font-extrabold text-[#f3dc8f] shadow-[0_6px_14px_-6px_rgba(0,0,0,0.5)] sm:-left-8 sm:h-8 sm:w-8 sm:text-sm" style={{ top: `${y}%` }}>
                {i + 1}
              </span>
            ))}
          </div>
          <ol className="space-y-2.5 sm:space-y-5">
            {ANATOMY.map((a, i) => (
              <li key={a.title} data-reveal style={rd(i)} className="lift flex gap-2.5 rounded-[14px] border border-[#14321c]/10 bg-white p-3 shadow-[0_14px_30px_-24px_rgba(20,50,28,0.6)] sm:gap-4 sm:rounded-[18px] sm:p-5">
                <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-[#14501b] text-xs font-extrabold text-[#f3dc8f] sm:h-9 sm:w-9 sm:text-sm">{i + 1}</span>
                <div>
                  <h3 className="text-[0.9rem] font-extrabold leading-tight text-[#14321c] sm:text-lg">{a.title.replace('\n', ' ')}</h3>
                  <p className="mt-0.5 text-[0.75rem] leading-snug text-[#3a4a3a] sm:mt-1 sm:text-[0.95rem]">{a.copy.replace('\n', ' ')}</p>
                </div>
              </li>
            ))}
            <li data-reveal style={rd(4)} className="pt-2">
              <button onClick={() => scrollToId('shop')} className="btn h-11 bg-[#14501b] px-5 text-sm font-bold text-white hover:bg-[#1d6a25] sm:h-12 sm:px-7 sm:text-base">
                Pick your pack <ArrowRight className="h-4 w-4" />
              </button>
            </li>
          </ol>
=======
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
>>>>>>> bf5a5a1d1262c331567778619f317beb6613b9e3
        </div>
>>>>>>> 96e8b31a3527d9564e553b4b5114b649fdf01a3c
      </div>
    </section>
  )
}
