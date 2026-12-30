import { useEffect, useState } from 'react'
<<<<<<< HEAD
import { AnimatePresence, m } from 'framer-motion'
import { Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react'
import { useCart } from '../store/useCart'
=======
<<<<<<< HEAD
import { AnimatePresence, m } from 'framer-motion'
=======
import { AnimatePresence, motion } from 'framer-motion'
>>>>>>> bf5a5a1d1262c331567778619f317beb6613b9e3
import { Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react'
import { useCart } from '../store/cart'
>>>>>>> 96e8b31a3527d9564e553b4b5114b649fdf01a3c
import { CHECKOUT_URL, RAZORPAY, BRAND, formatPrice } from '../config/site'
import { lockScroll, scrollToId } from '../lib/scroll'

export default function CartDrawer() {
  const { lines, total, count, setQty, remove, clear, open, setOpen } = useCart()
  const [note, setNote] = useState(false) // false | 'setup' | 'error' | 'paid'
  const [busy, setBusy] = useState(false)

  useEffect(() => {
    lockScroll(open)
<<<<<<< HEAD
    const esc = (e) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', esc)
    return () => {
      window.removeEventListener('keydown', esc)
      // closing the bag clears any setup/error note (a "paid" note stays)
      if (open) setNote((n) => (n === 'paid' ? n : false))
    }
=======
    if (!open) setNote((n) => (n === 'paid' ? n : false))
    const esc = (e) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', esc)
    return () => window.removeEventListener('keydown', esc)
>>>>>>> 96e8b31a3527d9564e553b4b5114b649fdf01a3c
  }, [open, setOpen])

  const checkout = async () => {
    if (RAZORPAY.keyId) {
      setBusy(true)
      try {
        await loadRazorpay()
        const amount = total * 100 // paise
        const items = lines.map((l) => ({ id: l.id, jars: l.product.jars, qty: l.qty, price: l.product.price }))
        let order_id
        if (RAZORPAY.orderEndpoint) {
          const r = await fetch(RAZORPAY.orderEndpoint, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ amount, currency: 'INR', items }) })
          if (!r.ok) throw new Error('order')
          order_id = (await r.json()).id
        }
        const rzp = new window.Razorpay({
          key: RAZORPAY.keyId,
          amount,
          currency: 'INR',
          name: BRAND.name,
          description: lines.map((l) => `${l.qty} × ${l.product.variant}`).join(', '),
          order_id,
          theme: { color: '#193D2D' },
          handler: () => {
            clear()
            setNote('paid')
          },
        })
        rzp.on('payment.failed', () => setNote('error'))
        rzp.open()
      } catch {
        setNote('error')
      } finally {
        setBusy(false)
      }
    } else if (CHECKOUT_URL) window.location.href = CHECKOUT_URL
    else setNote('setup')
  }

  return (
    <AnimatePresence>
      {open && (
        <>
<<<<<<< HEAD
          <m.div
=======
<<<<<<< HEAD
          <m.div
=======
          <motion.div
>>>>>>> bf5a5a1d1262c331567778619f317beb6613b9e3
>>>>>>> 96e8b31a3527d9564e553b4b5114b649fdf01a3c
            key="scrim"
            className="fixed inset-0 z-[80] bg-ink/30 backdrop-blur-[3px]"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setOpen(false)}
          />
<<<<<<< HEAD
          <m.aside
=======
<<<<<<< HEAD
          <m.aside
=======
          <motion.aside
>>>>>>> bf5a5a1d1262c331567778619f317beb6613b9e3
>>>>>>> 96e8b31a3527d9564e553b4b5114b649fdf01a3c
            key="drawer"
            role="dialog"
            aria-modal="true"
            aria-label="Shopping bag"
            className="fixed right-0 top-0 z-[90] flex h-[100dvh] w-full max-w-[440px] flex-col bg-ivory shadow-[-30px_0_80px_-30px_rgba(32,40,32,0.4)]"
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'tween', ease: [0.22, 1, 0.36, 1], duration: 0.55 }}
          >
            <div className="flex items-center justify-between border-b border-forest/10 px-6 py-5">
              <div>
                <p className="eyebrow">Your Bag</p>
                <p className="mt-1 text-sm text-ink/60">
                  {count} item{count === 1 ? '' : 's'}
                </p>
              </div>
              <button onClick={() => setOpen(false)} className="grid h-11 w-11 place-items-center rounded-full text-forest hover:bg-mint" aria-label="Close bag">
                <X className="h-5 w-5" strokeWidth={1.5} />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-6 py-4" data-lenis-prevent>
              {lines.length === 0 && note === 'paid' ? (
                <div className="flex h-full flex-col items-center justify-center text-center" role="status">
                  <p className="display text-4xl text-forest">Thank you!</p>
                  <p className="mt-3 max-w-[18rem] text-sm text-ink/60">Your payment was received. You'll get a confirmation from Razorpay shortly.</p>
                </div>
              ) : lines.length === 0 ? (
                <div className="flex h-full flex-col items-center justify-center text-center">
                  <div className="grid h-20 w-20 place-items-center rounded-full bg-mint text-forest">
                    <ShoppingBag className="h-8 w-8" strokeWidth={1.3} />
                  </div>
                  <p className="display mt-6 text-3xl text-forest">Your bag is empty</p>
                  <p className="mt-2 max-w-[16rem] text-sm text-ink/60">A breath of fresh air is one click away.</p>
                  <button
                    className="btn btn-primary mt-8"
                    onClick={() => {
                      setOpen(false)
                      setTimeout(() => scrollToId('shop'), 350)
                    }}
                  >
                    Shop the Inhaler
                  </button>
                </div>
              ) : (
                <ul className="divide-y divide-forest/10">
                  <AnimatePresence initial={false}>
                    {lines.map((l) => (
<<<<<<< HEAD
                      <m.li key={l.id} layout initial={{ opacity: 0, x: 40 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 60 }} transition={{ type: 'spring', stiffness: 260, damping: 26 }} className="flex gap-4 py-5">
                        <div className="relative grid h-28 w-24 shrink-0 place-items-center rounded-2xl bg-mint">
                          <m.img initial={{ scale: 0.4, rotate: -20, y: 20 }} animate={{ scale: 1, rotate: 0, y: 0 }} transition={{ type: 'spring', stiffness: 260, damping: 14, delay: 0.1 }} src={l.product.image} alt="" className="h-24 w-auto object-contain" />
=======
<<<<<<< HEAD
                      <m.li key={l.id} layout initial={{ opacity: 0, x: 40 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 60 }} transition={{ type: 'spring', stiffness: 260, damping: 26 }} className="flex gap-4 py-5">
                        <div className="relative grid h-28 w-24 shrink-0 place-items-center rounded-2xl bg-mint">
                          <m.img initial={{ scale: 0.4, rotate: -20, y: 20 }} animate={{ scale: 1, rotate: 0, y: 0 }} transition={{ type: 'spring', stiffness: 260, damping: 14, delay: 0.1 }} src={l.product.image} alt="" className="h-24 w-auto object-contain" />
=======
                      <motion.li key={l.id} layout initial={{ opacity: 0, x: 40 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 60 }} transition={{ type: 'spring', stiffness: 260, damping: 26 }} className="flex gap-4 py-5">
                        <div className="relative grid h-28 w-24 shrink-0 place-items-center rounded-2xl bg-mint">
                          <motion.img initial={{ scale: 0.4, rotate: -20, y: 20 }} animate={{ scale: 1, rotate: 0, y: 0 }} transition={{ type: 'spring', stiffness: 260, damping: 14, delay: 0.1 }} src={l.product.image} alt="" className="h-24 w-auto object-contain" />
>>>>>>> bf5a5a1d1262c331567778619f317beb6613b9e3
>>>>>>> 96e8b31a3527d9564e553b4b5114b649fdf01a3c
                          {l.product.jars > 1 && <span className="absolute right-1.5 top-1.5 rounded-full bg-forest px-2 py-0.5 text-[0.65rem] font-bold text-ivory">×{l.product.jars}</span>}
                        </div>
                        <div className="flex flex-1 flex-col">
                          <div className="flex items-start justify-between gap-2">
                            <div>
                              <p className="font-serif text-xl font-semibold leading-tight text-forest">{l.product.name}</p>
                              <p className="mt-0.5 text-xs font-semibold uppercase tracking-[0.15em] text-forest/60">Pack of {l.product.variant}</p>
                            </div>
                            <button onClick={() => remove(l.id)} className="grid h-9 w-9 shrink-0 place-items-center rounded-full text-ink/50 hover:bg-mint hover:text-forest" aria-label={`Remove ${l.product.variant} pack`}>
                              <Trash2 className="h-4 w-4" strokeWidth={1.5} />
                            </button>
                          </div>
                          <p className="mt-1 text-sm text-ink/60">{formatPrice(l.product.price)} per pack</p>
                          <div className="mt-auto flex items-center justify-between pt-3">
                            <Qty value={l.qty} onChange={(q) => setQty(l.id, q)} label={`${l.product.variant} pack`} />
                            <p className="font-semibold text-forest">{formatPrice(l.subtotal)}</p>
                          </div>
                        </div>
<<<<<<< HEAD
                      </m.li>
=======
<<<<<<< HEAD
                      </m.li>
=======
                      </motion.li>
>>>>>>> bf5a5a1d1262c331567778619f317beb6613b9e3
>>>>>>> 96e8b31a3527d9564e553b4b5114b649fdf01a3c
                    ))}
                  </AnimatePresence>
                </ul>
              )}
            </div>

            {lines.length > 0 && (
              <div className="border-t border-forest/10 px-6 py-6">
                <div className="flex items-center justify-between text-sm text-ink/70">
                  <span>Subtotal</span>
                  <span>{formatPrice(total)}</span>
                </div>
                <div className="mt-2 flex items-center justify-between">
                  <span className="font-serif text-2xl text-forest">Total</span>
                  <span className="font-serif text-2xl font-semibold text-forest">{formatPrice(total)}</span>
                </div>
                <p className="mt-1 text-xs text-ink/50">Shipping and taxes are calculated at checkout.</p>
                <button onClick={checkout} disabled={busy} className="btn btn-primary mt-5 w-full disabled:opacity-60">
                  {busy ? 'Opening secure checkout…' : 'Checkout'}
                </button>
                <p className="mt-3 text-center text-[0.7rem] text-ink/45">Payments are processed securely by Razorpay.</p>
                <Note note={note} />
              </div>
            )}
<<<<<<< HEAD
          </m.aside>
=======
<<<<<<< HEAD
          </m.aside>
=======
          </motion.aside>
>>>>>>> bf5a5a1d1262c331567778619f317beb6613b9e3
>>>>>>> 96e8b31a3527d9564e553b4b5114b649fdf01a3c
        </>
      )}
    </AnimatePresence>
  )
}

export function Qty({ value, onChange, label = 'item', min = 1, size = 'sm' }) {
  const h = size === 'lg' ? 'h-12' : 'h-10'
  return (
    <div className={`inline-flex ${h} items-center rounded-full border border-forest/20 bg-white/50`}>
      <button
        onClick={() => onChange(Math.max(min - 1, value - 1))}
        disabled={min === 1 && value <= 1 && size === 'lg'}
        className={`grid ${h} w-10 place-items-center text-forest disabled:opacity-30`}
        aria-label={`Decrease quantity of ${label}`}
      >
        <Minus className="h-3.5 w-3.5" />
      </button>
      <span className="w-7 text-center text-sm font-semibold tabular-nums" aria-live="polite">
        {value}
      </span>
      <button onClick={() => onChange(Math.min(99, value + 1))} className={`grid ${h} w-10 place-items-center text-forest`} aria-label={`Increase quantity of ${label}`}>
        <Plus className="h-3.5 w-3.5" />
      </button>
    </div>
  )
}

const loadRazorpay = () =>
  new Promise((res, rej) => {
    if (window.Razorpay) return res()
    const sc = document.createElement('script')
    sc.src = 'https://checkout.razorpay.com/v1/checkout.js'
    sc.onload = res
    sc.onerror = rej
    document.body.appendChild(sc)
  })

function Note({ note }) {
  const text = {
    setup: 'Online payment is being set up. Your bag is saved on this device — please check back soon to complete your order.',
    error: "The payment didn't go through. Please try again, or contact us if money was deducted.",
  }[note]
  return (
    <AnimatePresence>
      {text && (
<<<<<<< HEAD
        <m.p initial={{ opacity: 0, y: -6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="mt-3 rounded-xl bg-mint px-4 py-3 text-center text-xs text-forest" role="status">
          {text}
        </m.p>
=======
<<<<<<< HEAD
        <m.p initial={{ opacity: 0, y: -6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="mt-3 rounded-xl bg-mint px-4 py-3 text-center text-xs text-forest" role="status">
          {text}
        </m.p>
=======
        <motion.p initial={{ opacity: 0, y: -6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="mt-3 rounded-xl bg-mint px-4 py-3 text-center text-xs text-forest" role="status">
          {text}
        </motion.p>
>>>>>>> bf5a5a1d1262c331567778619f317beb6613b9e3
>>>>>>> 96e8b31a3527d9564e553b4b5114b649fdf01a3c
      )}
    </AnimatePresence>
  )
}
