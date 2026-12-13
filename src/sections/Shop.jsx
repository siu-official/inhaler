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
    </div>
  )
}

export default function Shop() {
  const root = useRef()
  const { add, setOpen } = useCart()
  const [sel, setSel] = useState(PACKS[1].id)
  const [qty, setQty] = useState(1)
  const [added, setAdded] = useState(false)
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
  }, [])

  const onKey = (e) => {
    const i = PACKS.findIndex((p) => p.id === sel)
    if (e.key === 'ArrowDown' || e.key === 'ArrowRight') setSel(PACKS[(i + 1) % PACKS.length].id)
    else if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') setSel(PACKS[(i - 1 + PACKS.length) % PACKS.length].id)
    else return
    e.preventDefault()
  }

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
    </section>
  )
}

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
  )
}
