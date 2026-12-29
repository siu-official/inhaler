import { useEffect, useRef, useState } from 'react'
import { Check, ChevronDown, ShieldCheck, ShoppingBag } from 'lucide-react'
import { INGREDIENTS, PACKS, PRODUCT_COPY, formatPrice } from '../config/site'
import { useCart } from '../store/cart'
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
    </div>
  )
}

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
  const { add, setOpen } = useCart()
  const [sel, setSel] = useState(PACKS[1].id)
  const [qty, setQty] = useState(1)
  const [added, setAdded] = useState(false)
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
  }, [])

  const onKey = (e) => {
    const i = PACKS.findIndex((p) => p.id === sel)
    const d = e.key === 'ArrowRight' || e.key === 'ArrowDown' ? 1 : e.key === 'ArrowLeft' || e.key === 'ArrowUp' ? -1 : 0
    if (!d) return
    e.preventDefault()
    setSel(PACKS[(i + d + PACKS.length) % PACKS.length].id)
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
    </section>
  )
}

// Fixed buy bar on phones while the shop is on screen
function MobileBuyBar({ pack, qty, onBuy }) {
  return (
    <div className="fixed inset-x-3 bottom-[6.25rem] z-[55] flex items-center gap-3 rounded-[20px] border border-[#e6c46e]/70 bg-[#14501b] px-4 py-3 text-white shadow-[0_20px_40px_-15px_rgba(0,0,0,0.6)] lg:hidden" style={{ marginBottom: 'env(safe-area-inset-bottom)' }}>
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
  )
}
