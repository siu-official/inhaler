import { useLayoutEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { BENEFITS } from '../config/site'
import { scene, setTrack } from '../store/scene'
import { ScrollTrigger } from '../lib/scroll'

const N = BENEFITS.length
const ease = [0.22, 1, 0.36, 1]

/*
 * Five art-directed studio environments. Each is a full-bleed backdrop
 * (lighting only — no shapes) that crossfades as the visitor scrolls,
 * while the 3D product, its lights and shadow are re-lit in WebGL.
 */
const ENV = [
  {
    // 01 — ivory studio, soft botanical (dappled) light
    dark: false,
    bg: 'radial-gradient(60% 55% at 50% 42%, #ffffff 0%, #F5F3EB 55%, #E9E6DC 100%)',
    floor: 'linear-gradient(180deg, rgba(233,230,220,0) 0%, #E4E1D6 100%)',
    gobo: true,
  },
  {
    // 02 — deep forest, atmospheric mist
    dark: true,
    bg: 'radial-gradient(55% 60% at 50% 40%, #2a5640 0%, #193D2D 45%, #0d2219 100%)',
    floor: 'linear-gradient(180deg, rgba(13,34,25,0) 0%, rgba(8,22,15,0.9) 100%)',
  },
  {
    // 03 — sage light into a charcoal studio
    dark: true,
    bg: 'radial-gradient(42% 55% at 50% 42%, rgba(220,230,214,0.32) 0%, rgba(120,151,123,0.14) 38%, #17231C 72%), #17231C',
    floor: 'linear-gradient(180deg, rgba(23,35,28,0) 0%, #101912 100%)',
  },
  {
    // 04 — warm sunrise studio, natural window light
    dark: false,
    bg: 'linear-gradient(115deg, #F7EBDD 0%, #F5F3EB 42%, #EDEBE2 100%)',
    floor: 'linear-gradient(180deg, rgba(237,235,226,0) 0%, #E6E0D3 100%)',
    window: true,
  },
  {
    // 05 — travel: dusk, depth and motion
    dark: true,
    bg: 'linear-gradient(180deg, #1c2e25 0%, #17231C 55%, #0f1813 100%)',
    floor: 'linear-gradient(180deg, rgba(15,24,19,0) 0%, #0b120e 100%)',
    lights: true,
  },
]

function Backdrop({ env }) {
  return (
    <>
      <div className="absolute inset-0" style={{ background: env.bg }} />
      {/* studio sweep / floor */}
      <div className="absolute inset-x-0 bottom-0 h-[42%]" style={{ background: env.floor }} />
      {env.gobo && (
        // light filtered through foliage: very soft, out-of-focus shadow
        <div className="absolute inset-0 opacity-[0.07] blur-[42px]" style={{ background: 'radial-gradient(18% 10% at 18% 22%, #193D2D, transparent), radial-gradient(14% 8% at 30% 14%, #193D2D, transparent), radial-gradient(12% 9% at 80% 18%, #193D2D, transparent), radial-gradient(16% 7% at 70% 8%, #193D2D, transparent)', animation: 'gobo 14s ease-in-out infinite alternate' }} />
      )}
      {env.window && (
        // soft morning light raking across the set
        <div className="absolute inset-0 opacity-60 blur-2xl" style={{ background: 'repeating-linear-gradient(115deg, rgba(255,236,206,0.0) 0 9%, rgba(255,236,206,0.55) 9% 13%, rgba(255,236,206,0) 13% 22%)', maskImage: 'linear-gradient(90deg, black, transparent 70%)', WebkitMaskImage: 'linear-gradient(90deg, black, transparent 70%)' }} />
      )}
      {env.lights && (
        // distant lights passing — like a window at dusk
        <div className="absolute inset-x-0 top-[30%] h-[30%] overflow-hidden opacity-70">
          {Array.from({ length: 14 }).map((_, i) => (
            <span key={i} className="absolute rounded-full blur-[6px]" style={{ width: 6 + (i % 4) * 5, height: 6 + (i % 4) * 5, top: `${(i * 37) % 90}%`, left: '105%', background: i % 3 ? 'rgba(220,230,214,0.5)' : 'rgba(255,222,180,0.45)', animation: `pass ${7 + (i % 5) * 2}s linear ${i * 0.9}s infinite` }} />
          ))}
        </div>
      )}
      <div className="grain absolute inset-0" />
    </>
  )
}

export default function Benefits() {
  const root = useRef()
  const layers = useRef([])
  const bar = useRef()
  const [idx, setIdx] = useState(0)

  useLayoutEffect(() => {
    let cur = 0
    const apply = (prog) => {
      const P = prog * (N - 1)
      scene.benefit = P
      layers.current.forEach((el, i) => {
        if (!el) return
        const w = Math.max(0, 1 - Math.abs(P - i) * 1.6)
        el.style.opacity = String(w)
        el.style.transform = `scale(${1.04 - w * 0.04})`
        el.style.visibility = w > 0.001 ? 'visible' : 'hidden'
      })
      if (bar.current) bar.current.style.transform = `scaleX(${prog})`
      const n = Math.round(P)
      if (n !== cur) {
        cur = n
        setIdx(n)
        root.current.dataset.dark = String(ENV[n].dark)
      }
    }
    apply(0)
    root.current.dataset.dark = String(ENV[0].dark)
    const st = ScrollTrigger.create({ trigger: root.current, start: 'top top', end: 'bottom bottom', scrub: true, onUpdate: (s) => apply(s.progress) })
    return () => st.kill()
  }, [])

  const jump = (i) => {
    const top = root.current.getBoundingClientRect().top + window.scrollY
    const span = root.current.offsetHeight - window.innerHeight
    window.scrollTo({ top: top + (span * i) / (N - 1), behavior: 'smooth' })
  }

  const b = BENEFITS[idx]
  const dark = ENV[idx].dark
  const ink = dark ? 'text-ivory' : 'text-charcoal'
  const sub = dark ? 'text-ivory/60' : 'text-charcoal/60'

  return (
    <section id="benefits" ref={root} className="relative h-[560vh]" aria-label="Benefits">
      <div className="sticky top-0 h-[100svh] overflow-hidden">
        {ENV.map((env, i) => (
          <div key={i} ref={(el) => (layers.current[i] = el)} className="absolute inset-0 will-change-[opacity,transform]">
            <Backdrop env={env} />
          </div>
        ))}

        {/* 3D product, lit per environment */}
        <div ref={setTrack('benefits')} className="absolute inset-0" />

        {/* top: category + progress */}
        <div className={`absolute inset-x-6 top-[5.5rem] z-10 flex items-center justify-between transition-colors duration-700 lg:inset-x-10 lg:top-28 ${ink}`}>
          <p className={`text-[0.65rem] font-semibold uppercase tracking-[0.32em] ${sub}`}>Benefits</p>
          <div className="flex items-center gap-4">
            <span className={`relative hidden h-px w-24 sm:block ${dark ? 'bg-ivory/20' : 'bg-charcoal/15'}`}>
              <span ref={bar} className={`absolute inset-0 origin-left ${dark ? 'bg-ivory' : 'bg-charcoal'}`} style={{ transform: 'scaleX(0)' }} />
            </span>
            <p className="font-sans text-xs font-medium tabular-nums tracking-[0.2em]" aria-live="polite">
              <span className="inline-block w-5 overflow-hidden align-bottom">
                <AnimatePresence mode="popLayout" initial={false}>
                  <motion.span key={b.n} className="inline-block" initial={{ y: '100%' }} animate={{ y: 0 }} exit={{ y: '-100%' }} transition={{ duration: 0.5, ease }}>
                    {b.n}
                  </motion.span>
                </AnimatePresence>
              </span>
              <span className={sub}> / 0{N}</span>
            </p>
          </div>
        </div>

        {/* bottom: editorial typography */}
        <div className={`absolute inset-x-6 bottom-[5.75rem] z-10 transition-colors duration-700 lg:bottom-14 lg:left-10 lg:right-auto lg:w-[min(560px,42vw)] ${ink}`}>
          <AnimatePresence mode="wait">
            <motion.div key={b.n} initial="out" animate="in" exit="gone">
              <motion.p
                variants={{ out: { opacity: 0, y: 8 }, in: { opacity: 1, y: 0, transition: { duration: 0.6, ease } }, gone: { opacity: 0, transition: { duration: 0.25 } } }}
                className={`flex items-center gap-3 text-[0.65rem] font-semibold uppercase tracking-[0.3em] ${sub}`}
              >
                <span className="tabular-nums">{b.n} / 0{N}</span>
                <span className={`h-px w-8 ${dark ? 'bg-ivory/30' : 'bg-charcoal/25'}`} />
                {b.title}
              </motion.p>
              <h3 className="display mt-4 text-[clamp(2.2rem,4.4vw,4.4rem)] italic leading-[1.02] tracking-[-0.01em]">
                {`“${b.headline}”`.split(' ').map((w, i) => (
                  <span key={i} className="mr-[0.24em] inline-block overflow-hidden pb-[0.08em] align-top">
                    <motion.span
                      className="inline-block"
                      variants={{ out: { y: '105%' }, in: { y: 0, transition: { duration: 0.9, ease, delay: 0.08 + 0.05 * i } }, gone: { y: '-105%', transition: { duration: 0.3, ease: 'easeIn' } } }}
                    >
                      {w}
                    </motion.span>
                  </span>
                ))}
              </h3>
              <motion.p
                variants={{ out: { opacity: 0, y: 14 }, in: { opacity: 1, y: 0, transition: { duration: 0.8, ease, delay: 0.35 } }, gone: { opacity: 0, transition: { duration: 0.2 } } }}
                className={`mt-4 max-w-md text-[0.95rem] leading-relaxed lg:text-base ${sub}`}
              >
                {b.copy}
              </motion.p>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* chapter index (desktop) */}
        <nav className={`absolute bottom-14 right-10 z-10 hidden items-center gap-5 lg:flex ${ink}`} aria-label="Benefit chapters">
          {BENEFITS.map((x, i) => (
            <button key={x.n} onClick={() => jump(i)} aria-label={x.title} aria-current={i === idx} className={`relative py-2 text-xs tabular-nums tracking-[0.15em] transition-opacity ${i === idx ? 'opacity-100' : 'opacity-35 hover:opacity-70'}`}>
              {x.n}
              {i === idx && <motion.span layoutId="ben-ind" className="absolute inset-x-0 -bottom-0.5 h-px bg-current" />}
            </button>
          ))}
        </nav>

        <p className={`absolute bottom-3 left-1/2 z-10 hidden w-[90%] max-w-xl -translate-x-1/2 text-center text-[0.6rem] leading-relaxed lg:block ${dark ? 'text-ivory/35' : 'text-charcoal/35'}`}>
          Intended aromatic experiences, not guaranteed outcomes. Not intended to diagnose, treat, cure or prevent any disease.
        </p>
      </div>
    </section>
  )
}
