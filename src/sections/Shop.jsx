<<<<<<< HEAD
import { useEffect, useRef, useState } from 'react'
import { Check, ChevronDown, ShieldCheck, ShoppingBag } from 'lucide-react'
import { INGREDIENTS, PACKS, PRODUCT_COPY, formatPrice } from '../config/site'
import { useCart } from '../store/useCart'
=======
<<<<<<< HEAD
import { useEffect, useRef, useState } from 'react'
import { Check, ChevronDown, ShieldCheck, ShoppingBag } from 'lucide-react'
import { INGREDIENTS, PACKS, PRODUCT_COPY, formatPrice } from '../config/site'
import { useCart } from '../store/cart'
>>>>>>> 96e8b31a3527d9564e553b4b5114b649fdf01a3c
import { Qty } from '../components/CartDrawer'
import { GardenBackdrop } from '../components/Garden'
import { SectionHead } from '../components/Section'
import { rd } from '../lib/reveal'

const BEST = PACKS.reduce((a, b) => (b.perJar < a.perJar ? b : a))

// The selected number of jars standing on a wood slice.
function Stage({ n, image }) {
  return (
    <div className="relative mx-auto aspect-[5/4] w-full max-w-[17rem] sm:max-w-[30rem]">
      <div className="absolute inset-[10%] rounded-full bg-[radial-gradient(circle,rgba(255,240,170,0.45),transparent_62%)]" />
      <div className="absolute bottom-[4%] left-1/2 w-[90%] -translate-x-1/2 rounded-[50%] bg-[radial-gradient(60%_60%_at_50%_40%,#c99a63,#8a5a32_70%,#5a3a1e)] shadow-[0_26px_36px_-14px_rgba(0,0,0,0.65)]" style={{ aspectRatio: '5 / 1' }} />
      <div key={n} className="pop absolute inset-x-0 bottom-[11%] top-[4%]">
        {Array.from({ length: n }, (_, i) => {
          const c = i - (n - 1) / 2
          return (
            <img
              key={i}
              src={image}
              alt=""
              className="absolute bottom-0 left-1/2 w-auto drop-shadow-[0_24px_22px_rgba(0,0,0,0.45)]"
              style={{ height: `${78 - (n - 1) * 8}%`, transform: `translateX(${-50 + c * (n > 2 ? 44 : 52)}%)`, zIndex: 10 - Math.abs(c) }}
            />
          )
        })}
      </div>
<<<<<<< HEAD
=======
=======
import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Check, ShieldCheck, ShoppingBag } from 'lucide-react'
import { PACKS, PRODUCT_COPY, UNIT_PRICE, formatPrice } from '../config/site'
import { useCart } from '../store/cart'
import { Qty } from '../components/CartDrawer'
import { scene, setTrack, subscribe } from '../store/scene'
import { gsap } from '../lib/scroll'
import SplitReveal from '../components/SplitReveal'

const PACK_BG = { 1: ['#F5F3EB', '#DCE6D6'], 2: ['#F5F3EB', '#dfeedd'], 3: ['#f3f4e6', '#d3e7cc'], 4: ['#eef3e4', '#c3ddb8'] }

const BEST = PACKS.reduce((a, b) => (b.perJar < a.perJar ? b : a))

function useTween(value, ms = 600) {
  const [v, setV] = useState(value)
  const from = useRef(value)
  useEffect(() => {
    const a = from.current
    const t0 = performance.now()
    let raf
    const step = (t) => {
      const k = Math.min(1, (t - t0) / ms)
      const e = 1 - Math.pow(1 - k, 3)
      const cur = a + (value - a) * e
      from.current = cur
      setV(cur)
      if (k < 1) raf = requestAnimationFrame(step)
    }
    raf = requestAnimationFrame(step)
    return () => cancelAnimationFrame(raf)
  }, [value, ms])
  return Math.round(v)
}

// Fan of jars on the stage
function JarStage({ n, image }) {
  const h = `${66 - (n - 1) * 7}%`
  const slots = Array.from({ length: n }, (_, i) => {
    const c = i - (n - 1) / 2
    return { x: c * (n > 2 ? 36 : 40), r: c * 7, y: Math.abs(c) * 4, z: 10 - Math.abs(c) }
  })
  return (
    <div className="absolute inset-0">
      <AnimatePresence>
      {slots.map((s, i) => (
        <motion.img
          key={i}
          src={image}
          alt=""
          initial={{ y: -260, opacity: 0, rotate: s.r - 25, x: `${-50 + s.x}%` }}
          animate={{ y: `${s.y}%`, opacity: 1, rotate: s.r, x: `${-50 + s.x}%` }}
          exit={{ y: 120, opacity: 0, scale: 0.8, transition: { duration: 0.3 } }}
          transition={{ type: 'spring', stiffness: 170, damping: 17, delay: i * 0.06 }}
          className="ripple-hover absolute bottom-[12%] left-1/2 w-auto origin-bottom drop-shadow-[0_40px_40px_rgba(37,77,56,0.28)]"
          style={{ zIndex: s.z, height: h }}
        />
      ))}
      </AnimatePresence>
>>>>>>> bf5a5a1d1262c331567778619f317beb6613b9e3
>>>>>>> 96e8b31a3527d9564e553b4b5114b649fdf01a3c
    </div>
  )
}

<<<<<<< HEAD
=======
<<<<<<< HEAD
>>>>>>> 96e8b31a3527d9564e553b4b5114b649fdf01a3c
function PackOption({ p, on, onPick }) {
  return (
    <button
      role="radio"
      aria-checked={on}
      tabIndex={on ? 0 : -1}
      onClick={onPick}
      className={`relative flex flex-col items-center rounded-[14px] border-2 px-1 pb-2.5 pt-3.5 text-center sm:rounded-[16px] sm:px-2 sm:pb-3 sm:pt-4 transition-[colors,transform] duration-300 hover:-translate-y-1 ${
        on ? 'border-[#f3dc8f] bg-[#fbf7ec] text-[#14321c]' : 'border-white/25 bg-white/5 text-white hover:border-white/50'
      }`}
    >
      {p.id === BEST.id && <span className="absolute -top-2.5 whitespace-nowrap rounded-full bg-[#f3dc8f] px-1.5 py-0.5 text-[0.5rem] sm:px-2 sm:text-[0.58rem] font-extrabold uppercase tracking-[0.08em] text-[#14501b]">Best value</span>}
      <span className="flex h-6 items-end gap-px sm:h-8 sm:gap-0.5" aria-hidden="true">
        {Array.from({ length: p.jars }, (_, i) => (
          <img key={i} src={p.image} alt="" className="h-full w-auto" />
        ))}
      </span>
      <span className="mt-1.5 text-[0.68rem] font-extrabold uppercase sm:mt-2 sm:text-sm">{p.variant}</span>
      <span className="text-[0.95rem] font-extrabold tabular-nums sm:text-lg">{formatPrice(p.price)}</span>
      <span className={`text-[0.6rem] sm:text-[0.7rem] ${on ? 'text-[#3a4a3a]' : 'text-white/70'}`}>{formatPrice(p.perJar)} / jar</span>
      {on && (
        <span className="absolute right-1 top-1 grid h-4 w-4 sm:right-2 sm:top-2 sm:h-5 sm:w-5 place-items-center rounded-full bg-[#14501b] text-white">
          <Check className="h-3 w-3" strokeWidth={3.5} />
        </span>
      )}
    </button>
  )
}

function WhatsInside() {
  return (
    <details className="group rounded-[16px] border border-white/20 bg-black/15 px-4 py-3 text-white [&_summary::-webkit-details-marker]:hidden">
      <summary className="flex cursor-pointer list-none items-center justify-between text-sm font-bold uppercase tracking-[0.12em]">
        What&apos;s inside each jar
        <ChevronDown className="h-4 w-4 group-open:rotate-180" />
      </summary>
      <ul className="mt-3 divide-y divide-white/10">
        {INGREDIENTS.map((g) => (
          <li key={g.key} className="flex items-center justify-between py-1.5 text-sm">
            <span>{g.name}</span>
            <span className="font-bold tabular-nums text-[#f3dc8f]">{g.pct ? `${g.pct}%` : g.qs}</span>
          </li>
        ))}
      </ul>
    </details>
  )
}

export default function Shop() {
  const root = useRef()
  const cta = useRef()
<<<<<<< HEAD
=======
=======
export default function Shop() {
  const root = useRef()
>>>>>>> bf5a5a1d1262c331567778619f317beb6613b9e3
>>>>>>> 96e8b31a3527d9564e553b4b5114b649fdf01a3c
  const { add, setOpen } = useCart()
  const [sel, setSel] = useState(PACKS[1].id)
  const [qty, setQty] = useState(1)
  const [added, setAdded] = useState(false)
<<<<<<< HEAD
=======
<<<<<<< HEAD
>>>>>>> 96e8b31a3527d9564e553b4b5114b649fdf01a3c
  const [inView, setInView] = useState(false)
  const [ctaPassed, setCtaPassed] = useState(false)
  const pack = PACKS.find((p) => p.id === sel)
  const total = pack.price * qty
  const save = (pack.mrp - pack.price) * qty

  // the phone buy bar only shows once the in-page buttons have scrolled away
  useEffect(() => {
    const a = new IntersectionObserver(([e]) => setInView(e.isIntersecting), { threshold: 0.1 })
    // the buttons have scrolled up past the top of the screen
    const b = new IntersectionObserver(([e]) => setCtaPassed(!e.isIntersecting && e.boundingClientRect.top < 0))
    a.observe(root.current)
    b.observe(cta.current)
    return () => {
      a.disconnect()
      b.disconnect()
    }
<<<<<<< HEAD
=======
=======
  const pack = PACKS.find((p) => p.id === sel)
  const total = useTween(pack.price * qty)
  const save = (pack.mrp - pack.price) * qty
  const [inView, setInView] = useState(false)
  const [ready, setReady] = useState(scene.ready)
  useEffect(() => subscribe(() => setReady(scene.ready)), [])
  useEffect(() => {
    scene.packJars = pack.jars
  }, [pack.jars])
  useEffect(() => {
    const io = new IntersectionObserver(([e]) => setInView(e.isIntersecting), { threshold: 0.15 })
    io.observe(root.current)
    return () => io.disconnect()
  }, [])

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      // the jar stage turns and drifts with scroll
      gsap.fromTo('.jar-stage', { yPercent: 6 }, { yPercent: -4, ease: 'none', scrollTrigger: { trigger: root.current, start: 'top bottom', end: 'bottom top', scrub: true } })
      gsap.fromTo('.sh-in', { y: 50, opacity: 0 }, { y: 0, opacity: 1, stagger: 0.08, duration: 1, ease: 'expo.out', scrollTrigger: { trigger: root.current, start: 'top 70%' } })
    }, root)
    return () => ctx.revert()
>>>>>>> bf5a5a1d1262c331567778619f317beb6613b9e3
>>>>>>> 96e8b31a3527d9564e553b4b5114b649fdf01a3c
  }, [])

  const onKey = (e) => {
    const i = PACKS.findIndex((p) => p.id === sel)
<<<<<<< HEAD
=======
<<<<<<< HEAD
>>>>>>> 96e8b31a3527d9564e553b4b5114b649fdf01a3c
    const d = e.key === 'ArrowRight' || e.key === 'ArrowDown' ? 1 : e.key === 'ArrowLeft' || e.key === 'ArrowUp' ? -1 : 0
    if (!d) return
    e.preventDefault()
    setSel(PACKS[(i + d + PACKS.length) % PACKS.length].id)
  }
<<<<<<< HEAD
=======
=======
    if (e.key === 'ArrowDown' || e.key === 'ArrowRight') setSel(PACKS[(i + 1) % PACKS.length].id)
    else if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') setSel(PACKS[(i - 1 + PACKS.length) % PACKS.length].id)
    else return
    e.preventDefault()
  }

>>>>>>> bf5a5a1d1262c331567778619f317beb6613b9e3
>>>>>>> 96e8b31a3527d9564e553b4b5114b649fdf01a3c
  const onAdd = () => {
    add(pack.id, qty)
    setAdded(true)
    setTimeout(() => setAdded(false), 1600)
  }
  const onBuy = () => {
    add(pack.id, qty)
    setOpen(true)
  }

  return (
<<<<<<< HEAD
=======
<<<<<<< HEAD
>>>>>>> 96e8b31a3527d9564e553b4b5114b649fdf01a3c
    <section id="shop" ref={root} className="relative overflow-hidden bg-[#2b5a22] pb-32 pt-14 lg:py-28" aria-label="Pick your pack">
      <GardenBackdrop />
      <div className="relative mx-auto max-w-[1240px] px-5 lg:px-8">
        <SectionHead eyebrow="Shop" title="Pick your pack" sub="More jars, lower price per jar." />
        <div className="mt-6 grid items-center gap-6 lg:mt-14 lg:grid-cols-2 lg:gap-16">
          <div data-reveal>
            <Stage n={pack.jars} image={pack.image} />
          </div>

          <div data-reveal style={rd(1, 120)} className="text-white">
            <div role="radiogroup" aria-label="Pack size" onKeyDown={onKey} className="grid grid-cols-4 gap-2 sm:gap-3">
              {PACKS.map((p) => (
                <PackOption key={p.id} p={p} on={p.id === sel} onPick={() => setSel(p.id)} />
              ))}
            </div>

            <div className="mt-4 rounded-[20px] bg-[#fbf7ec] p-4 sm:mt-6 sm:p-5 text-[#14321c] shadow-[0_24px_48px_-26px_rgba(0,0,0,0.7)] lg:p-6">
              <div className="flex flex-wrap items-end justify-between gap-4">
                <div>
                  <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#14321c]/60">Pack of {pack.variant}</p>
                  <p key={total} className="pop mt-1 text-[2.6rem] font-extrabold leading-none tabular-nums" aria-live="polite">
                    {formatPrice(total)}
                  </p>
                  {save > 0 && (
                    <p className="mt-1.5 text-sm">
                      <span className="text-[#14321c]/50 line-through">{formatPrice(pack.mrp * qty)}</span> <span className="font-bold text-[#2d7a2c]">You save {formatPrice(save)}</span>
                    </p>
                  )}
                </div>
                <div>
                  <p className="mb-1.5 text-xs font-bold uppercase tracking-[0.18em] text-[#14321c]/60">Packs</p>
                  <Qty value={qty} onChange={(q) => setQty(Math.max(1, q))} label={`${pack.variant} pack`} size="lg" />
                </div>
              </div>
              <div ref={cta} className="mt-5 grid grid-cols-2 gap-3">
                <button onClick={onAdd} className="btn h-12 whitespace-nowrap border-2 border-[#14501b] px-3 text-sm font-bold text-[#14501b] hover:bg-[#14501b]/5 lg:text-base">
                  {added ? <Check className="h-4 w-4" /> : <ShoppingBag className="h-4 w-4" />} {added ? 'Added' : 'Add to cart'}
                </button>
                <button onClick={onBuy} className="btn h-12 whitespace-nowrap bg-[#14501b] px-3 text-sm font-bold text-white hover:bg-[#1d6a25] lg:text-base">
                  Buy now
                </button>
              </div>
              <p className="mt-4 flex items-center gap-2 text-xs text-[#3a4a3a]">
                <ShieldCheck className="h-4 w-4 text-[#2d7a2c]" strokeWidth={1.8} /> Secure payment via Razorpay
              </p>
            </div>

            <p className="mt-5 hidden text-[0.95rem] leading-relaxed text-white/80 sm:block">{PRODUCT_COPY}</p>
            <div className="mt-4">
              <WhatsInside />
            </div>
          </div>
        </div>
      </div>
      {inView && ctaPassed && <MobileBuyBar pack={pack} qty={qty} onBuy={onBuy} />}
<<<<<<< HEAD
=======
=======
    <section id="shop" ref={root} data-dark="false" className="relative overflow-hidden py-24 transition-[background] duration-700 md:py-32" style={{ background: `linear-gradient(180deg, ${PACK_BG[pack.jars][0]}, ${PACK_BG[pack.jars][1]})` }}>
      <div className="mx-auto max-w-[1300px] px-6 md:px-10">
        <div className="sh-in flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <SplitReveal text="Pick your pack" weight className="display vskew text-[clamp(3rem,6.4vw,6rem)] uppercase leading-[0.95] tracking-[-0.02em] text-forest" />
          <p className="max-w-sm text-base text-ink/65">More jars, lower price per jar. Payment is handled by Razorpay.</p>
        </div>

        <div className="mt-12 grid items-center gap-10 lg:grid-cols-[1.05fr_1fr] lg:gap-16">
          {/* stage — 3D studio product shot (PNG fallback until WebGL is ready) */}
          <div className="sh-in relative h-[46svh] min-h-[320px] overflow-hidden rounded-[6px] lg:h-[68svh]">
            <div className="absolute inset-0 bg-[radial-gradient(70%_60%_at_50%_38%,#ffffff_0%,#F5F3EB_55%,#E7E4D9_100%)]" />
            <div className="absolute inset-x-0 bottom-0 h-[38%] bg-[linear-gradient(180deg,rgba(231,228,217,0),#DFDBCE)]" />
            <div ref={setTrack('shop')} className="absolute inset-0" />
            {!ready && (
              <div className="jar-stage absolute inset-0">
                <JarStage n={pack.jars} image={pack.image} />
              </div>
            )}
            <div className="absolute inset-x-5 bottom-4 flex items-end justify-between text-charcoal">
              <AnimatePresence mode="wait">
                <motion.p key={pack.id} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -6 }} className="text-[0.65rem] font-semibold uppercase tracking-[0.28em] text-charcoal/60">
                  Pack of {pack.variant} · {formatPrice(pack.perJar)} per jar
                </motion.p>
              </AnimatePresence>
              {pack.mrp > pack.price && (
                <p className="text-[0.65rem] font-semibold uppercase tracking-[0.28em] text-botanical">Save {formatPrice(pack.mrp - pack.price)}</p>
              )}
            </div>
          </div>

          {/* options */}
          <div className="sh-in">
            <div role="radiogroup" aria-label="Pack size" onKeyDown={onKey} className="divide-y divide-forest/10 border-y border-forest/10">
              {PACKS.map((p) => {
                const on = p.id === sel
                return (
                  <button
                    key={p.id}
                    role="radio"
                    aria-checked={on}
                    tabIndex={on ? 0 : -1}
                    onClick={() => setSel(p.id)}
                    className={`group relative flex w-full items-center gap-4 px-4 py-4 text-left transition-colors duration-300 md:px-5 ${on ? 'text-ivory' : 'text-ink hover:bg-white/50'}`}
                  >
                    {on && <motion.span layoutId="pack-hl" className="absolute inset-0 rounded-[8px] bg-forest" transition={{ type: 'spring', stiffness: 380, damping: 32 }} />}
                    <span className={`relative grid h-6 w-6 shrink-0 place-items-center rounded-full border ${on ? 'border-lime bg-lime text-forest' : 'border-forest/30'}`}>{on && <Check className="h-3.5 w-3.5" strokeWidth={3} />}</span>
                    <span className="relative flex-1">
                      <span className="flex items-center gap-2">
                        <span className="display whitespace-nowrap text-[1.7rem] sm:text-3xl">{p.variant}</span>
                        <span className="hidden gap-0.5 sm:flex" aria-hidden="true">
                          {Array.from({ length: p.jars }).map((_, i) => (
                            <span key={i} className={`h-3.5 w-2.5 rounded-[3px] ${on ? 'bg-lime' : 'bg-forest/30'}`} />
                          ))}
                        </span>
                        {p.id === BEST.id && <span className={`ml-1 rounded-full px-2 py-0.5 text-[0.6rem] font-bold uppercase tracking-wider ${on ? 'bg-lime text-forest' : 'bg-forest text-ivory'}`}>Best value</span>}
                      </span>
                      {/* per-jar bar */}
                      <span className="mt-2 flex items-center gap-3">
                        <span className={`hidden h-1 w-28 overflow-hidden rounded-full sm:block ${on ? 'bg-ivory/20' : 'bg-forest/10'}`}>
                          <span className={`block h-full rounded-full ${on ? 'bg-lime' : 'bg-forest/50'}`} style={{ width: `${(p.perJar / UNIT_PRICE) * 100}%` }} />
                        </span>
                        <span className={`whitespace-nowrap text-xs ${on ? 'text-ivory/70' : 'text-ink/55'}`}>{formatPrice(p.perJar)} per jar</span>
                      </span>
                    </span>
                    <span className="relative text-right">
                      <span className="display block text-[1.7rem] sm:text-3xl">{formatPrice(p.price)}</span>
                      {p.mrp > p.price && <span className={`text-xs line-through ${on ? 'text-ivory/50' : 'text-ink/40'}`}>{formatPrice(p.mrp)}</span>}
                    </span>
                  </button>
                )
              })}
            </div>

            <div className="mt-8 flex flex-wrap items-end justify-between gap-4">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-forest/60">Total</p>
                <p className="display text-6xl text-forest tabular-nums" aria-live="polite">{formatPrice(total)}</p>
                <AnimatePresence mode="wait">
                  {save > 0 && (
                    <motion.p key={save} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="mt-1 text-sm font-semibold text-[#78977B]">
                      You save {formatPrice(save)} vs single jars
                    </motion.p>
                  )}
                </AnimatePresence>
              </div>
              <div>
                <p className="mb-2 text-right text-xs text-ink/50">Packs</p>
                <Qty value={qty} onChange={(q) => setQty(Math.max(1, q))} label={`${pack.variant} pack`} size="lg" />
              </div>
            </div>

            <div className="mt-6 grid grid-cols-2 gap-3">
              <button onClick={onAdd} className="btn btn-ghost">
                <AnimatePresence mode="wait" initial={false}>
                  <motion.span key={added ? 'a' : 'b'} initial={{ y: 10, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: -10, opacity: 0 }} className="flex items-center gap-2">
                    {added ? <Check className="h-4 w-4" /> : <ShoppingBag className="h-4 w-4" />} {added ? 'Added' : 'Add to Cart'}
                  </motion.span>
                </AnimatePresence>
              </button>
              <button onClick={onBuy} className="btn btn-primary">
                Buy {pack.variant}
              </button>
            </div>
            <p className="mt-4 flex items-center gap-2 text-xs text-ink/50">
              <ShieldCheck className="h-4 w-4 text-forest" strokeWidth={1.5} /> Secure payment via Razorpay
            </p>
            <p className="mt-6 max-w-md text-sm leading-relaxed text-ink/60">{PRODUCT_COPY}</p>
          </div>
        </div>
      </div>
      <MobileBuyBar visible={inView} pack={pack} qty={qty} onBuy={onBuy} />
>>>>>>> bf5a5a1d1262c331567778619f317beb6613b9e3
>>>>>>> 96e8b31a3527d9564e553b4b5114b649fdf01a3c
    </section>
  )
}

<<<<<<< HEAD
// Fixed buy bar on phones while the shop is on screen
function MobileBuyBar({ pack, qty, onBuy }) {
  return (
    <div className="fixed inset-x-0 bottom-14 z-[55] flex items-center gap-3 border-t border-[#e6c46e]/70 bg-[#14501b] px-4 py-2.5 text-white shadow-[0_-10px_24px_-14px_rgba(0,0,0,0.5)] lg:hidden" style={{ marginBottom: 'env(safe-area-inset-bottom)' }}>
=======
<<<<<<< HEAD
// Fixed buy bar on phones while the shop is on screen
function MobileBuyBar({ pack, qty, onBuy }) {
  return (
    <div className="fixed inset-x-3 bottom-[6.25rem] z-[55] flex items-center gap-3 rounded-[20px] border border-[#e6c46e]/70 bg-[#14501b] px-4 py-3 text-white shadow-[0_20px_40px_-15px_rgba(0,0,0,0.6)] lg:hidden" style={{ marginBottom: 'env(safe-area-inset-bottom)' }}>
>>>>>>> 96e8b31a3527d9564e553b4b5114b649fdf01a3c
      <img src={pack.image} alt="" className="h-11 w-auto" />
      <div className="min-w-0 flex-1">
        <p className="truncate text-[0.68rem] font-bold uppercase tracking-[0.14em] text-[#f3dc8f]">
          {qty > 1 ? `${qty} × ` : ''}Pack of {pack.variant}
        </p>
        <p className="text-2xl font-extrabold leading-tight tabular-nums">{formatPrice(pack.price * qty)}</p>
      </div>
      <button onClick={onBuy} className="btn h-11 bg-[#f3dc8f] px-5 font-bold text-[#14501b]">
        Buy now
      </button>
    </div>
<<<<<<< HEAD
=======
=======
// Fixed shopping control on phones while the shop is on screen
function MobileBuyBar({ visible, pack, qty, onBuy }) {
  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ y: 80, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 80, opacity: 0 }}
          transition={{ type: 'spring', stiffness: 300, damping: 30 }}
          className="fixed inset-x-3 bottom-[6.25rem] z-[55] flex items-center gap-3 rounded-[22px] bg-forest px-4 py-3 text-ivory shadow-[0_20px_40px_-15px_rgba(16,45,34,0.6)] lg:hidden"
          style={{ marginBottom: 'env(safe-area-inset-bottom)' }}
        >
          <div className="min-w-0 flex-1">
            <p className="truncate text-[0.7rem] uppercase tracking-[0.18em] text-lime">
              {qty > 1 ? `${qty} × ` : ''}Pack of {pack.variant}
            </p>
            <p className="display text-2xl leading-tight">{formatPrice(pack.price * qty)}</p>
          </div>
          <button onClick={onBuy} className="btn h-11 bg-lime px-5 text-forest">
            Buy now
          </button>
        </motion.div>
      )}
    </AnimatePresence>
>>>>>>> bf5a5a1d1262c331567778619f317beb6613b9e3
>>>>>>> 96e8b31a3527d9564e553b4b5114b649fdf01a3c
  )
}
