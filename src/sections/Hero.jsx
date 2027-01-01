import { useEffect, useRef, useState } from 'react'
import { ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react'
import heroBg from '../assets/hero-bg.webp'
import heroLogo from '../assets/hero-logo.webp'
import baAfter from '../assets/ba-after.webp'
import baBefore from '../assets/ba-before.webp'
import how1 from '../assets/how-1.webp'
import how2 from '../assets/how-2.webp'
import how3 from '../assets/how-3.webp'
import { BEFORE_AFTER, FEATURES, HERO, HOWTO, PRODUCTS } from '../config/site'
import { GardenBackdrop } from '../components/Garden'
import { scrollToId } from '../lib/scroll'

const SLIDE_LABELS = ['INHALE', 'Product', 'Feel the difference', 'How to use']
const HOW_IMAGES = [how1, how2, how3]
const AUTO_INTERVAL = 6500

const MOBILE_BENEFITS = [
  'Stuffy Nose Relief',
  'Alertness & Less Fatigue',
  'Relieves Dizziness & Nausea',
  'Eases Tension & Mild Headaches',
  '100% Herbal',
]

function HeroSlideOne({ onHowTo, onReady }) {
  return (
    <div className="relative h-full w-full shrink-0 overflow-hidden bg-[#173f1f]">
      {/* Background image (shared across mobile and desktop) */}
      <div className="absolute inset-0">
        <img
          src={heroBg}
          alt="A woman enjoying the aroma of the INHALE Veda herbal inhaler in a sunlit garden"
          fetchPriority="high"
          decoding="sync"
          onLoad={onReady}
          className="hero-bg absolute inset-0 h-full w-full object-cover object-[75%_25%] lg:object-[70%_50%]"
        />
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(10,34,17,0.82)_0%,rgba(10,34,17,0.68)_50%,rgba(10,34,17,0.92)_100%)] lg:bg-[linear-gradient(90deg,rgba(10,34,17,0.78)_0%,rgba(10,34,17,0.45)_36%,rgba(10,34,17,0)_58%)]" />
      </div>

      {/* Mobile hero */}
      <div className="relative mx-auto flex flex-col items-center px-4 pb-10 pt-3 text-center lg:hidden">
        <img src={heroLogo} alt="INHALE Veda Herbal Inhaler" width="320" height="276" className="w-[115px] sm:w-[145px]" />
        <p className="mt-1.5 inline-flex items-center gap-1.5 rounded-full border border-[#f3dc8f]/50 bg-[#14321c]/80 px-2.5 py-0.5 text-[0.6rem] font-extrabold uppercase tracking-[0.12em] text-[#f3dc8f]">
          Inspired by Thai • More Than 5+ Botanicals Inside
        </p>

        <h1 className="mt-2 text-[1.45rem] font-extrabold uppercase leading-[1.02] tracking-[-0.02em] sm:text-[1.75rem]">
          {HERO.line1.split('\n').map((l) => (
            <span key={l} className="block">
              {l}
            </span>
          ))}
        </h1>
        <p className="mt-0.5 -rotate-2 font-[family-name:var(--font-script)] text-[1.45rem] leading-[1.1] text-[#F7D94C]">
          100% Herbal
        </p>

        <div className="relative my-1.5 w-[7.5rem] sm:w-[9rem]">
          <div className="absolute inset-[6%] rounded-full bg-[radial-gradient(circle,rgba(255,240,170,0.48),transparent_68%)]" />
          <img
            src={PRODUCTS[0].image}
            alt="INHALE Veda Herbal Inhaler jar"
            fetchPriority="high"
            decoding="sync"
            className="float relative z-10 mx-auto w-full drop-shadow-[0_22px_20px_rgba(0,0,0,0.5)]"
          />
        </div>

        <div className="flex flex-wrap justify-center gap-1">
          {MOBILE_BENEFITS.map((b) => (
            <span key={b} className="rounded-full border border-[#d9bb6e]/55 bg-[#173f1f]/85 px-2 py-0.5 text-[0.6rem] font-bold text-[#f3dc8f]">
              {b}
            </span>
          ))}
        </div>

        <div className="mt-3 grid w-full max-w-xs grid-cols-2 gap-2">
          <button onClick={() => scrollToId('shop')} className="btn h-10 bg-white px-3 text-xs font-bold text-[#1d4a22] hover:bg-[#F5F3EB] sm:text-sm">
            {HERO.cta} <ArrowRight className="h-3.5 w-3.5" />
          </button>
          <button onClick={onHowTo} className="btn h-10 border-2 border-white/80 px-3 text-xs font-bold text-white hover:bg-white/10 sm:text-sm">
            How to use
          </button>
        </div>
      </div>

      {/* Desktop campaign hero */}
      <div className="relative mx-auto hidden max-w-[1240px] px-8 pb-16 lg:flex lg:min-h-[calc(100svh-4.5rem)] lg:items-center">
        <div className="hero-in max-w-[34rem]">
          <img src={heroLogo} alt="INHALE Veda Herbal Inhaler" width="320" height="276" className="mb-5 w-[min(230px,24svh)]" />
          <h1 className="text-[clamp(2.2rem,min(5.2vw,8svh),4.8rem)] font-extrabold uppercase leading-[0.98] tracking-[-0.02em]">
            {HERO.line1.split('\n').map((l) => (
              <span key={l} className="block">
                {l}
              </span>
            ))}
          </h1>
          <p className="mt-3 text-[clamp(1.05rem,1.8vw,1.6rem)] font-semibold leading-tight">{HERO.line2}</p>
          <p className="text-[clamp(1.05rem,2vw,1.9rem)] font-extrabold uppercase leading-tight">{HERO.line3}</p>
          <p className="mt-1 -rotate-2 font-[family-name:var(--font-script)] text-[clamp(2rem,min(4vw,6.5svh),3.8rem)] leading-[1.2] text-[#F7D94C]">{HERO.highlight}</p>
          <div className="mt-7 flex flex-wrap gap-3">
            <button onClick={() => scrollToId('shop')} className="btn h-14 bg-white px-8 text-[1.05rem] font-bold text-[#1d4a22] hover:bg-[#F5F3EB]">
              {HERO.cta} <ArrowRight className="h-5 w-5" />
            </button>
            <button onClick={onHowTo} className="btn h-14 border-2 border-white/80 px-7 text-[1.05rem] font-bold text-white hover:bg-white/10">
              How to use
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

function ProductSlide() {
  return (
    <div className="relative h-full w-full shrink-0 overflow-hidden bg-[#2b5a22]">
      <GardenBackdrop focus="0% 50%" />
      <div className="relative mx-auto grid h-full max-w-[1240px] items-center gap-3 px-4 pb-10 pt-3 lg:min-h-[calc(100svh-4.5rem)] lg:grid-cols-2 lg:gap-12 lg:px-8 lg:pb-16 lg:pt-0">
        <div className="order-2 max-w-[34rem] lg:order-1">
          <p className="text-[0.68rem] font-extrabold uppercase tracking-[0.26em] text-[#f3dc8f] lg:text-xs">The product</p>
          <h2 className="mt-1 text-[clamp(1.45rem,5vw,4rem)] font-extrabold uppercase leading-[0.98] tracking-[-0.02em] lg:mt-2">
            {FEATURES.title}
          </h2>
          <p className="mt-1.5 text-xs font-medium text-white/90 sm:text-sm lg:mt-3 lg:text-lg">{FEATURES.subtitle}</p>
          <div className="mt-2.5 flex flex-wrap gap-1.5 lg:mt-4 lg:gap-2">
            {FEATURES.items.map((item) => (
              <span key={item.key} className="rounded-full border border-[#d9bb6e]/60 bg-[#173f1f]/75 px-2.5 py-1 text-[0.62rem] font-bold uppercase tracking-[0.06em] text-[#f3dc8f] lg:px-3.5 lg:py-1.5 lg:text-xs">
                {item.title.replace('\n', ' ')}
              </span>
            ))}
          </div>
          <div className="mt-3.5 grid grid-cols-2 gap-2 sm:flex sm:flex-wrap lg:mt-6 lg:gap-3">
            <button onClick={() => scrollToId('shop')} className="btn h-10 bg-white px-4 text-xs font-bold text-[#1d4a22] hover:bg-[#F5F3EB] sm:text-sm lg:h-14 lg:px-8 lg:text-[1.05rem]">
              {HERO.cta} <ArrowRight className="h-4 w-4 lg:h-5 lg:w-5" />
            </button>
            <button onClick={() => scrollToId('film')} className="btn h-10 border-2 border-white/80 px-4 text-xs font-bold text-white hover:bg-white/10 sm:text-sm lg:h-14 lg:px-7 lg:text-[1.05rem]">
              Ingredients
            </button>
          </div>
        </div>

        <div className="order-1 flex flex-col items-center justify-center lg:order-2">
          <div className="relative mx-auto w-[min(50vw,12.5rem)] sm:w-[14rem] lg:w-[22rem]">
            <div className="absolute inset-[8%] rounded-full bg-[radial-gradient(circle,rgba(255,240,170,0.42),transparent_65%)]" />
            <img
              src={PRODUCTS[0].image}
              alt="INHALE herbal inhaler jar"
              decoding="async"
              className="float relative z-10 mx-auto w-[78%] drop-shadow-[0_26px_24px_rgba(0,0,0,0.45)]"
            />
            <div
              className="relative -mt-[10%] w-full rounded-[50%] bg-[radial-gradient(60%_60%_at_50%_40%,#c99a63,#8a5a32_70%,#5a3a1e)] shadow-[0_24px_34px_-12px_rgba(0,0,0,0.6)]"
              style={{ aspectRatio: '5 / 1' }}
            />
          </div>
        </div>
      </div>
    </div>
  )
}

function FeelDifferenceSlide() {
  return (
    <div className="relative h-full w-full shrink-0 overflow-hidden bg-[#173f1f]">
      <div className="relative aspect-[4/3] w-full max-h-[260px] overflow-hidden lg:aspect-auto lg:max-h-none lg:absolute lg:inset-0 lg:h-auto">
        <img
          src={baAfter}
          alt="Woman smiling as she breathes in the INHALE aroma"
          decoding="async"
          className="absolute inset-0 h-full w-full object-cover object-[42%_18%] lg:object-[62%_25%]"
        />
        <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-b from-transparent to-[#173f1f] lg:hidden" />
        <div className="absolute inset-0 hidden bg-[linear-gradient(90deg,rgba(10,34,17,0.84)_0%,rgba(10,34,17,0.55)_42%,rgba(10,34,17,0.12)_72%)] lg:block" />
      </div>

      <div className="relative mx-auto grid max-w-[1240px] items-center gap-3 px-4 pb-10 lg:h-full lg:min-h-[calc(100svh-4.5rem)] lg:grid-cols-[1.15fr_0.85fr] lg:gap-6 lg:px-8 lg:pb-16">
        <div className="-mt-6 max-w-[34rem] lg:mt-0">
          <p className="text-[0.68rem] font-extrabold uppercase tracking-[0.26em] text-[#f3dc8f] lg:text-xs">Feel the difference</p>
          <h2 className="mt-1 text-[clamp(1.45rem,5vw,4rem)] font-extrabold uppercase leading-[0.98] tracking-[-0.02em] lg:mt-2">
            Before &amp; with INHALE
          </h2>
          <p className="mt-1.5 text-xs font-medium text-white/90 sm:text-sm lg:mt-3 lg:text-lg">{BEFORE_AFTER.ribbon}</p>
          <ul className="mt-2.5 grid grid-cols-2 gap-1.5 lg:mt-4 lg:block lg:space-y-2">
            {BEFORE_AFTER.after.items.map((item) => (
              <li key={item.icon} className="inline-flex w-full items-center gap-1.5 rounded-lg bg-white/12 px-2.5 py-1.5 text-[0.68rem] font-bold text-white backdrop-blur-sm lg:mr-2 lg:w-auto lg:gap-2.5 lg:rounded-xl lg:px-3.5 lg:py-2 lg:text-sm">
                <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#F7D94C] lg:h-2 lg:w-2" />
                {item.title.replace('\n', ' ')}
              </li>
            ))}
          </ul>
          <div className="mt-3.5 flex flex-wrap gap-3 lg:mt-6">
            <button onClick={() => scrollToId('shop')} className="btn h-10 bg-white px-5 text-xs font-bold text-[#1d4a22] hover:bg-[#F5F3EB] sm:text-sm lg:h-14 lg:px-8 lg:text-[1.05rem]">
              {HERO.cta} <ArrowRight className="h-4 w-4 lg:h-5 lg:w-5" />
            </button>
          </div>
        </div>

        <div className="hidden justify-end lg:flex">
          <div className="grid w-full max-w-[23rem] grid-cols-2 gap-3 rounded-[22px] border border-[#dcbf72]/70 bg-[#14321c]/80 p-3 backdrop-blur-md shadow-[0_24px_48px_-20px_rgba(0,0,0,0.65)]">
            <div className="overflow-hidden rounded-2xl bg-[#2a2d2f]">
              <img src={baBefore} alt="Before INHALE" decoding="async" className="aspect-[4/5] w-full object-cover object-[60%_25%] saturate-[0.65]" />
              <p className="py-1.5 text-center text-[0.68rem] font-extrabold uppercase tracking-[0.08em] text-white/90">Before</p>
            </div>
            <div className="overflow-hidden rounded-2xl bg-[#1f5a24]">
              <img src={baAfter} alt="With INHALE" decoding="async" className="aspect-[4/5] w-full object-cover object-[35%_25%]" />
              <p className="py-1.5 text-center text-[0.68rem] font-extrabold uppercase tracking-[0.08em] text-[#f3dc8f]">With INHALE</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

function HowToSlide() {
  return (
    <div className="relative h-full w-full shrink-0 overflow-hidden bg-[#244d1f]">
      <GardenBackdrop focus="100% 50%" />
      <div className="relative mx-auto grid h-full max-w-[1240px] items-center gap-3 px-4 pb-10 pt-3 lg:min-h-[calc(100svh-4.5rem)] lg:grid-cols-[0.95fr_1.05fr] lg:gap-10 lg:px-8 lg:pb-16 lg:pt-0">
        <div className="max-w-[34rem]">
          <p className="text-[0.68rem] font-extrabold uppercase tracking-[0.26em] text-[#f3dc8f] lg:text-xs">{HOWTO.title}</p>
          <h2 className="mt-1 text-[clamp(1.45rem,5vw,3.8rem)] font-extrabold uppercase leading-[0.98] tracking-[-0.02em] lg:mt-2">
            {HOWTO.subtitle}
          </h2>
          <ol className="mt-2.5 space-y-1.5 lg:mt-4 lg:space-y-2.5">
            {HOWTO.steps.map((s, i) => (
              <li key={s.title} className="flex items-start gap-2.5 rounded-xl border border-white/15 bg-black/20 px-3 py-1.5 backdrop-blur-sm lg:gap-3 lg:rounded-2xl lg:px-4 lg:py-2.5">
                <span className="grid h-5 w-5 shrink-0 place-items-center rounded-full bg-[#f3dc8f] text-xs font-extrabold text-[#14501b] lg:h-7 lg:w-7 lg:text-sm">{i + 1}</span>
                <div>
                  <p className="text-xs font-extrabold uppercase tracking-[0.04em] text-white lg:text-sm">{s.title}</p>
                  <p className="text-[0.68rem] leading-snug text-white/80 sm:text-xs lg:text-sm">{s.copy}</p>
                </div>
              </li>
            ))}
          </ol>
          <div className="mt-3.5 flex flex-wrap gap-3 lg:mt-6">
            <button onClick={() => scrollToId('shop')} className="btn h-10 bg-white px-5 text-xs font-bold text-[#1d4a22] hover:bg-[#F5F3EB] sm:text-sm lg:h-14 lg:px-8 lg:text-[1.05rem]">
              {HERO.cta} <ArrowRight className="h-4 w-4 lg:h-5 lg:w-5" />
            </button>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-2 sm:gap-4">
          {HOWTO.steps.map((s, i) => (
            <div key={s.title} className="overflow-hidden rounded-[14px] border-2 border-[#dcbf72] bg-[#fdf6eb] shadow-[0_22px_44px_-22px_rgba(0,0,0,0.65)] lg:rounded-[18px]">
              <div className="flex items-center gap-1 px-2 pt-1.5 sm:gap-1.5 sm:px-3 sm:pt-3">
                <span className="grid h-4 w-4 shrink-0 place-items-center rounded-full bg-[#14501b] text-[0.6rem] font-extrabold text-[#f3dc8f] sm:h-6 sm:w-6 sm:text-xs">{i + 1}</span>
                <p className="truncate text-[0.6rem] font-extrabold uppercase text-[#173a22] sm:text-xs">{s.title}</p>
              </div>
              <img
                src={HOW_IMAGES[i]}
                alt={`Step ${i + 1}: ${s.title}`}
                decoding="async"
                className="mt-1 aspect-[3/4] w-full object-contain object-bottom lg:aspect-[18/25]"
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

// Auto-scrolling campaign hero: Hero, Product, Feel the difference, How to use.
export default function Hero() {
  const rootRef = useRef(null)
  const touchStartX = useRef(null)
  const [active, setActive] = useState(0)
  const [paused, setPaused] = useState(false)
  const [heroLoaded, setHeroLoaded] = useState(false)
  const [visited, setVisited] = useState(() => new Set([0]))
  const count = SLIDE_LABELS.length

  const markVisited = (idx) =>
    setVisited((prev) => {
      if (prev.has(idx)) return prev
      const s = new Set(prev)
      s.add(idx)
      return s
    })

  const go = (next) => {
    const idx = ((next % count) + count) % count
    markVisited(idx)
    setActive(idx)
  }

  // Fallback so slide preloading still starts even if onLoad fires from cache before mount
  useEffect(() => {
    const t = setTimeout(() => setHeroLoaded(true), 1200)
    return () => clearTimeout(t)
  }, [])

  const isSlideMounted = (i) => i === 0 || visited.has(i) || i === active || (heroLoaded && i === (active + 1) % count)

  useEffect(() => {
    const el = rootRef.current
    if (!el || paused) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    let visible = true
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting
    }, { threshold: 0.15 })
    io.observe(el)

    const timer = setInterval(() => {
      if (!visible || document.hidden) return
      setActive((prev) => {
        const next = (prev + 1) % count
        markVisited(next)
        return next
      })
    }, AUTO_INTERVAL)

    return () => {
      clearInterval(timer)
      io.disconnect()
    }
  }, [paused, count])

  const onTouchStart = (e) => {
    touchStartX.current = e.touches[0].clientX
    setPaused(true)
  }

  const onTouchEnd = (e) => {
    if (touchStartX.current !== null) {
      const dx = e.changedTouches[0].clientX - touchStartX.current
      if (Math.abs(dx) > 45) go(dx < 0 ? active + 1 : active - 1)
    }
    touchStartX.current = null
    setPaused(false)
  }

  return (
    <section
      ref={rootRef}
      id="home"
      aria-roledescription="carousel"
      aria-label="INHALE highlights"
      onTouchStart={onTouchStart}
      onTouchEnd={onTouchEnd}
      className="relative overflow-hidden bg-[#173f1f] pt-16 text-white lg:min-h-[100svh] lg:pt-[4.5rem]"
    >
      <div
        className="flex transition-transform duration-1000 ease-out will-change-transform lg:min-h-[calc(100svh-4.5rem)]"
        style={{ transform: `translateX(-${active * 100}%)` }}
      >
        <HeroSlideOne onHowTo={() => go(3)} onReady={() => setHeroLoaded(true)} />
        {isSlideMounted(1) ? <ProductSlide /> : <div className="h-full w-full shrink-0 bg-[#2b5a22]" />}
        {isSlideMounted(2) ? <FeelDifferenceSlide /> : <div className="h-full w-full shrink-0 bg-[#173f1f]" />}
        {isSlideMounted(3) ? <HowToSlide /> : <div className="h-full w-full shrink-0 bg-[#244d1f]" />}
      </div>

      <button
        type="button"
        onClick={() => go(active - 1)}
        aria-label="Previous slide"
        className="absolute left-3 top-1/2 z-20 hidden h-11 w-11 -translate-y-1/2 place-items-center rounded-full border border-white/25 bg-black/30 text-white backdrop-blur-md transition hover:bg-black/50 lg:grid"
      >
        <ChevronLeft className="h-5 w-5" />
      </button>
      <button
        type="button"
        onClick={() => go(active + 1)}
        aria-label="Next slide"
        className="absolute right-3 top-1/2 z-20 hidden h-11 w-11 -translate-y-1/2 place-items-center rounded-full border border-white/25 bg-black/30 text-white backdrop-blur-md transition hover:bg-black/50 lg:grid"
      >
        <ChevronRight className="h-5 w-5" />
      </button>

      <div className="absolute inset-x-0 bottom-2.5 z-20 flex items-center justify-center gap-2 px-4 lg:bottom-4">
        {SLIDE_LABELS.map((label, i) => (
          <button
            key={label}
            type="button"
            onClick={() => go(i)}
            aria-label={`Show ${label}`}
            aria-current={i === active ? 'true' : undefined}
            className={`h-2.5 rounded-full transition-all duration-300 ${
              i === active ? 'w-7 bg-[#f3dc8f] shadow-md' : 'w-2.5 bg-white/45 hover:bg-white/75'
            }`}
          />
        ))}
      </div>
    </section>
  )
}
