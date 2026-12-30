<<<<<<< HEAD
=======
<<<<<<< HEAD
>>>>>>> 96e8b31a3527d9564e553b4b5114b649fdf01a3c
import { ArrowRight } from 'lucide-react'
import heroBg from '../assets/hero-bg.webp'
import heroLogo from '../assets/hero-logo.webp'
import { HERO } from '../config/site'
import { scrollToId } from '../lib/scroll'

// Campaign hero. Desktop: text over the photo. Phones: photo on top, text on a green panel below.
export default function Hero() {
  return (
    <section id="home" className="relative overflow-hidden bg-[#173f1f] pt-16 text-white lg:min-h-[100svh] lg:pt-[4.5rem]">
      <div className="relative h-[52svh] min-h-[300px] overflow-hidden lg:absolute lg:inset-0 lg:h-auto">
        <img src={heroBg} alt="A woman enjoying the aroma of the INHALE Veda herbal inhaler in a sunlit garden" fetchPriority="high" className="hero-bg absolute inset-0 h-full w-full object-cover object-[72%_35%] lg:object-[70%_50%]" />
        <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-b from-transparent to-[#173f1f] lg:hidden" />
        <div className="absolute inset-0 hidden bg-[linear-gradient(90deg,rgba(10,34,17,0.78)_0%,rgba(10,34,17,0.45)_36%,rgba(10,34,17,0)_58%)] lg:block" />
      </div>

      <div className="relative mx-auto max-w-[1240px] px-5 pb-12 lg:flex lg:min-h-[calc(100svh-4.5rem)] lg:items-center lg:px-8 lg:pb-12">
        <div className="hero-in -mt-10 max-w-[34rem] lg:mt-0">
          <img src={heroLogo} alt="INHALE Veda Herbal Inhaler" width="320" height="276" className="mb-5 hidden w-[min(230px,24svh)] lg:block" />
          <h1 className="text-[clamp(2.1rem,8.5vw,4.8rem)] font-extrabold uppercase leading-[0.98] tracking-[-0.02em] lg:text-[clamp(2.2rem,min(5.2vw,8svh),4.8rem)]">
            {HERO.line1.split('\n').map((l) => (
              <span key={l} className="block">
                {l}
              </span>
            ))}
          </h1>
          <p className="mt-3 text-[clamp(1.05rem,1.8vw,1.6rem)] font-semibold leading-tight">{HERO.line2}</p>
          <p className="text-[clamp(1.05rem,2vw,1.9rem)] font-extrabold uppercase leading-tight">{HERO.line3}</p>
          <p className="mt-1 -rotate-2 font-[family-name:var(--font-script)] text-[clamp(2rem,min(4vw,6.5svh),3.8rem)] leading-[1.2] text-[#F7D94C] max-lg:text-[2.2rem]">{HERO.highlight}</p>
          <div className="mt-6 grid grid-cols-2 gap-3 sm:flex sm:flex-wrap lg:mt-7">
            <button onClick={() => scrollToId('shop')} className="btn h-13 bg-white px-6 text-base font-bold text-[#1d4a22] hover:bg-[#F5F3EB] lg:h-14 lg:px-8 lg:text-[1.05rem]">
              {HERO.cta} <ArrowRight className="h-5 w-5" />
            </button>
            <button onClick={() => scrollToId('how')} className="btn h-13 border-2 border-white/80 px-6 text-base font-bold text-white hover:bg-white/10 lg:h-14 lg:px-7 lg:text-[1.05rem]">
              How to use
            </button>
          </div>
        </div>
      </div>
<<<<<<< HEAD
=======
=======
import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import { PRODUCTS } from '../config/site'
import { emit, scene, setTrack, subscribe } from '../store/scene'
import { gsap, lockScroll, ScrollTrigger, scrollToId } from '../lib/scroll'
import SplitReveal from '../components/SplitReveal'

const ease = [0.22, 1, 0.36, 1]
const INTRO_SECONDS = 5.4

export default function Hero() {
  const root = useRef()
  const ring = useRef()
  const [ready, setReady] = useState(scene.ready)
  const [text, setText] = useState(scene.introDone)
  const [playing, setPlaying] = useState(!scene.introDone)
  const finishRef = useRef(() => {})

  useEffect(() => subscribe(() => setReady(scene.ready)), [])

  // ── Cinematic intro controller ──
  useEffect(() => {
    if (scene.introDone) return
    let tween = null
    let timer = null
    let done = false
    const finish = (instant = false) => {
      if (done) return
      done = true
      clearTimeout(timer)
      tween?.kill()
      gsap.to(scene, { intro: 1, duration: instant ? 0 : 0.9, ease: 'power2.out' })
      scene.introDone = true
      emit()
      setText(true)
      setPlaying(false)
      lockScroll(false)
      off()
    }
    finishRef.current = () => finish(false)
    const start = () => {
      if (tween || done) return
      tween = gsap.to(scene, {
        intro: 1,
        duration: INTRO_SECONDS,
        ease: 'power1.inOut',
        onUpdate: () => {
          if (ring.current) ring.current.style.strokeDashoffset = String(100 - scene.intro * 100)
          if (scene.intro > 0.6) setText(true)
        },
        onComplete: () => finish(true),
      })
    }
    const skip = (e) => {
      if (e.type === 'keydown' && !['Space', 'ArrowDown', 'PageDown', 'Enter', 'Escape'].includes(e.code)) return
      finish(false)
    }
    const evs = ['wheel', 'touchmove', 'keydown']
    const off = () => evs.forEach((ev) => window.removeEventListener(ev, skip))

    if (scene.reduced) {
      finish(true)
      return
    }
    lockScroll(true)
    evs.forEach((ev) => window.addEventListener(ev, skip, { passive: true }))
    // never make visitors wait: if 3D isn't ready quickly, show the real hero
    if (scene.ready) start()
    const unsub = subscribe(() => scene.ready && start())
    // ?intro in the URL always waits for the 3D (handy for previews)
    if (!/[?&]intro/.test(location.search)) timer = setTimeout(() => !tween && finish(true), 2000)
    return () => {
      unsub()
      off()
      clearTimeout(timer)
    }
  }, [])

  // scroll drives product rotation / camera
  useLayoutEffect(() => {
    const st = ScrollTrigger.create({ trigger: root.current, start: 'top top', end: 'bottom top', scrub: true, onUpdate: (s) => (scene.hero = s.progress) })
    return () => st.kill()
  }, [])

  return (
    <section id="home" ref={root} data-dark="true" className="relative h-[100svh] min-h-[560px] overflow-hidden bg-[radial-gradient(ellipse_at_50%_45%,#1d4433_0%,#193D2D_45%,#08170f_100%)] text-ivory">
      <div className="grain absolute inset-0" />
      {/* 3D world */}
      <div ref={setTrack('hero')} className="absolute inset-0" />

      {/* poster while 3D loads / without WebGL */}
      <motion.div initial={false} animate={{ opacity: ready ? 0 : 1 }} transition={{ duration: 0.4 }} className="pointer-events-none absolute inset-0 grid place-items-center">
        <div className="absolute h-[60vmin] w-[60vmin] rounded-full bg-[radial-gradient(circle,rgba(181,213,173,0.35),transparent_65%)]" />
        <img src={PRODUCTS[0].image} alt="INHALE Herbal Inhaler" fetchPriority="high" className="floaty relative h-[44svh] w-auto drop-shadow-[0_40px_50px_rgba(0,0,0,0.5)]" />
      </motion.div>

      {/* typography placed around the product */}
      <div className="pointer-events-none relative z-10 mx-auto h-full max-w-[1500px] px-6 lg:px-10">
        <motion.p initial={{ opacity: 0 }} animate={{ opacity: text ? 1 : 0 }} transition={{ duration: 1, delay: 0.2 }} className="eyebrow absolute left-6 top-24 !text-lime lg:left-10 lg:top-28">
          The Art of Every Breath
        </motion.p>

        <SplitReveal
          as="h1"
          text="One Breath."
          play={text}
          stagger={0.035}
          weight
          className="display vskew absolute left-6 top-[7.5rem] text-[clamp(2.8rem,10vw,10.5rem)] uppercase leading-[0.88] tracking-[-0.03em] lg:left-10 lg:top-[22%]"
        />
        <SplitReveal
          as="p"
          text={'A Different\nFeeling.'}
          play={text}
          delay={0.35}
          stagger={0.03}
          weight
          className="display vskew absolute right-6 top-[11.5rem] text-right text-[clamp(2.1rem,7.4vw,8rem)] lg:top-auto uppercase italic leading-[0.9] tracking-[-0.02em] text-lime lg:bottom-[24%] lg:right-10"
        />

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: text ? 1 : 0, y: text ? 0 : 20 }} transition={{ duration: 1, ease, delay: 0.8 }} className="pointer-events-auto absolute bottom-28 left-6 right-6 lg:bottom-12 lg:left-10 lg:right-auto lg:max-w-sm">
          <p className="text-[0.95rem] leading-relaxed text-ivory/70">Discover the refreshing world of herbal wellness.</p>
          <div className="mt-5 flex flex-wrap gap-3">
            <button className="btn group bg-lime text-forest hover:bg-ivory" onClick={() => scrollToId('experience')}>
              Enter the Experience <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </button>
            <button className="btn border border-ivory/30 text-ivory hover:bg-white/10" onClick={() => scrollToId('shop')}>
              Shop Now
            </button>
          </div>
        </motion.div>

        <motion.div initial={{ opacity: 0 }} animate={{ opacity: text && !playing ? 1 : 0 }} transition={{ delay: 1.2 }} className="absolute bottom-12 right-10 hidden items-center gap-3 text-[0.65rem] uppercase tracking-[0.3em] text-ivory/50 lg:flex">
          Scroll
          <span className="relative h-10 w-px overflow-hidden bg-ivory/20">
            <span className="absolute inset-x-0 top-0 h-1/2 bg-lime" style={{ animation: 'rise 2.2s ease-in-out infinite' }} />
          </span>
        </motion.div>
      </div>

      {/* intro overlay */}
      <AnimatePresence>
        {playing && (
          <motion.div exit={{ opacity: 0 }} transition={{ duration: 0.6 }} className="absolute inset-0 z-20">
            <motion.p initial={{ opacity: 0, letterSpacing: '0.6em' }} animate={{ opacity: [0, 1, 1, 0], letterSpacing: ['0.6em', '0.4em', '0.4em', '0.3em'] }} transition={{ duration: 3.2, times: [0, 0.25, 0.7, 1], delay: 0.4 }} className="absolute inset-x-0 top-[62%] text-center text-[0.7rem] font-semibold uppercase text-ivory/70">
              The Art of Every Breath
            </motion.p>
            <button onClick={() => finishRef.current()} className="absolute bottom-8 right-6 flex items-center gap-3 rounded-full border border-ivory/25 px-4 py-2.5 text-[0.7rem] font-semibold uppercase tracking-[0.2em] text-ivory/80 backdrop-blur hover:bg-white/10 lg:right-10">
              <svg viewBox="0 0 36 36" className="h-5 w-5 -rotate-90" aria-hidden="true">
                <circle cx="18" cy="18" r="15.9" fill="none" stroke="currentColor" strokeOpacity="0.25" strokeWidth="2" />
                <circle ref={ring} cx="18" cy="18" r="15.9" fill="none" stroke="#DCE6D6" strokeWidth="2" pathLength="100" strokeDasharray="100" strokeDashoffset="100" />
              </svg>
              Skip intro
            </button>
          </motion.div>
        )}
      </AnimatePresence>
>>>>>>> bf5a5a1d1262c331567778619f317beb6613b9e3
>>>>>>> 96e8b31a3527d9564e553b4b5114b649fdf01a3c
    </section>
  )
}
