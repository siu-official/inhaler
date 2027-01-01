import { useEffect, useState } from 'react'
import { AnimatePresence, m } from 'framer-motion'
import { Banknote, CreditCard, Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react'
import { useAuth } from '../store/useAuth'
import { useCart } from '../store/useCart'
import { CHECKOUT_URL, RAZORPAY, BRAND, formatPrice } from '../config/site'
import { lockScroll, scrollToId } from '../lib/scroll'

export default function CartDrawer() {
  const { user, placeOrder, verifyPayment, failPayment } = useAuth()
  const { lines, total, count, setQty, remove, clear, open, setOpen } = useCart()
  const [note, setNote] = useState(false) // false | 'setup' | 'error' | 'paid'
  const [errMsg, setErrMsg] = useState('')
  const [lastOrderId, setLastOrderId] = useState('')
  const [busy, setBusy] = useState(false)
  const [guestName, setGuestName] = useState('')
  const [guestEmail, setGuestEmail] = useState('')
  const [guestPhone, setGuestPhone] = useState('')
  const [guestAddress, setGuestAddress] = useState('')
  const [paymentMethod, setPaymentMethod] = useState('Cash on Delivery') // 'Cash on Delivery' | 'Razorpay'

  useEffect(() => {
    lockScroll(open)
    const esc = (e) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', esc)
    return () => {
      window.removeEventListener('keydown', esc)
      // closing the bag clears any setup/error note (a "paid" note stays)
      if (open) setNote((n) => (n === 'paid' ? n : false))
    }
  }, [open, setOpen])

  const checkout = async () => {
    setErrMsg('')
    const customerEmail = (user?.email || guestEmail).trim()
    const customerName = (user?.name || guestName || customerEmail.split('@')[0] || 'Customer').trim()
    const phone = (user?.phone || guestPhone).trim()
    const address = (user?.address || guestAddress).trim()

    if (!customerEmail || !customerEmail.includes('@')) {
      setErrMsg('Please enter a valid email address for your order.')
      setNote('error')
      return
    }
    if (!address) {
      setErrMsg('Please enter your delivery address.')
      setNote('error')
      return
    }

    const idempotencyKey = `idem_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`
    const orderItems = lines.map((l) => ({
      id: l.id,
      name: l.product.name,
      variant: l.product.variant,
      qty: l.qty,
      price: l.product.price,
    }))

    if (paymentMethod === 'Razorpay') {
      if (RAZORPAY.keyId) {
        setBusy(true)
        try {
          await loadRazorpay()
          const pendingOrder = await placeOrder({
            items: orderItems,
            total,
            paymentMethod: 'Razorpay',
            customerName,
            customerEmail,
            phone,
            address,
            idempotencyKey,
          })
          const rzp = new window.Razorpay({
            key: RAZORPAY.keyId,
            amount: total * 100,
            currency: 'INR',
            name: BRAND.name,
            description: lines.map((l) => `${l.qty} × ${l.product.variant}`).join(', '),
            order_id: pendingOrder.razorpayOrderId || undefined,
            theme: { color: '#193D2D' },
            handler: async (response) => {
              const verified = await verifyPayment({
                orderId: pendingOrder.id,
                razorpayOrderId: response.razorpay_order_id || pendingOrder.razorpayOrderId,
                razorpayPaymentId: response.razorpay_payment_id,
                razorpaySignature: response.razorpay_signature,
              })
              if (!verified.ok) {
                setNote('error')
                return
              }
              setLastOrderId(pendingOrder.id)
              clear()
              setNote('paid')
            },
          })
          rzp.on('payment.failed', async (resp) => {
            await failPayment({ orderId: pendingOrder.id, reason: resp?.error?.description || 'Payment failed' })
            setNote('error')
          })
          rzp.open()
        } catch (err) {
          setErrMsg(err?.message || '')
          setNote('error')
        } finally {
          setBusy(false)
        }
      } else if (CHECKOUT_URL) {
        window.location.href = CHECKOUT_URL
      } else {
        setErrMsg('Online payment is not configured yet. Please select Cash on Delivery.')
        setNote('setup')
      }
      return
    }

    // Cash on Delivery
    setBusy(true)
    try {
      const order = await placeOrder({
        items: orderItems,
        total,
        paymentMethod: 'Cash on Delivery',
        customerName,
        customerEmail,
        phone,
        address,
        idempotencyKey,
      })
      setLastOrderId(order.id)
      clear()
      setNote('paid')
    } catch (err) {
      setErrMsg(err?.message || 'Could not place order. Please try again.')
      setNote('error')
    } finally {
      setBusy(false)
    }
  }

  return (
    <AnimatePresence>
      {open && (
        <>
          <m.div
            key="scrim"
            className="fixed inset-0 z-[80] bg-ink/30 backdrop-blur-[3px]"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setOpen(false)}
          />
          <m.aside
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
                  <p className="mt-3 max-w-[18rem] text-sm text-ink/60">
                    Order <strong>{lastOrderId}</strong> has been placed. Track it anytime from your dashboard.
                  </p>
                  <a
                    href={user ? '#/dashboard' : '#/login'}
                    onClick={() => setOpen(false)}
                    className="btn btn-primary mt-6"
                  >
                    {user ? 'View in Dashboard' : 'Sign in to Track'}
                  </a>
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
                      <m.li key={l.id} layout initial={{ opacity: 0, x: 40 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 60 }} transition={{ type: 'spring', stiffness: 260, damping: 26 }} className="flex gap-4 py-5">
                        <div className="relative grid h-28 w-24 shrink-0 place-items-center rounded-2xl bg-mint">
                          <m.img initial={{ scale: 0.4, rotate: -20, y: 20 }} animate={{ scale: 1, rotate: 0, y: 0 }} transition={{ type: 'spring', stiffness: 260, damping: 14, delay: 0.1 }} src={l.product.image} alt="" className="h-24 w-auto object-contain" />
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
                      </m.li>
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
                {(!user || !user.address) && (
                  <div className="mt-3 space-y-2 rounded-2xl border border-forest/15 bg-white/70 p-3">
                    {!user && (
                      <div className="grid grid-cols-2 gap-2">
                        <input
                          type="text"
                          value={guestName}
                          onChange={(e) => setGuestName(e.target.value)}
                          placeholder="Full name"
                          className="rounded-lg border border-forest/20 bg-white px-3 py-2 text-xs outline-none focus:border-forest"
                        />
                        <input
                          type="tel"
                          value={guestPhone}
                          onChange={(e) => setGuestPhone(e.target.value)}
                          placeholder="Phone"
                          className="rounded-lg border border-forest/20 bg-white px-3 py-2 text-xs outline-none focus:border-forest"
                        />
                        <input
                          type="email"
                          value={guestEmail}
                          onChange={(e) => setGuestEmail(e.target.value)}
                          placeholder="Email address *"
                          className="col-span-2 rounded-lg border border-forest/20 bg-white px-3 py-2 text-xs outline-none focus:border-forest"
                        />
                      </div>
                    )}
                    <input
                      type="text"
                      value={guestAddress}
                      onChange={(e) => setGuestAddress(e.target.value)}
                      placeholder="Delivery address *"
                      className="w-full rounded-lg border border-forest/20 bg-white px-3 py-2 text-xs outline-none focus:border-forest"
                    />
                  </div>
                )}
                {/* Payment Option */}
                <div className="mt-3 grid grid-cols-2 gap-2" role="radiogroup" aria-label="Payment method">
                  <button
                    type="button"
                    role="radio"
                    aria-checked={paymentMethod === 'Cash on Delivery'}
                    onClick={() => {
                      setPaymentMethod('Cash on Delivery')
                      setNote(false)
                    }}
                    className={`flex items-center justify-center gap-1.5 rounded-xl border px-3 py-2.5 text-xs font-bold transition-colors ${
                      paymentMethod === 'Cash on Delivery'
                        ? 'border-[#1f5a24] bg-[#1f5a24] text-white'
                        : 'border-forest/20 bg-white/70 text-forest hover:border-forest'
                    }`}
                  >
                    <Banknote className="h-3.5 w-3.5" /> Cash on Delivery
                  </button>
                  <button
                    type="button"
                    role="radio"
                    aria-checked={paymentMethod === 'Razorpay'}
                    onClick={() => {
                      setPaymentMethod('Razorpay')
                      setNote(false)
                    }}
                    className={`flex items-center justify-center gap-1.5 rounded-xl border px-3 py-2.5 text-xs font-bold transition-colors ${
                      paymentMethod === 'Razorpay'
                        ? 'border-[#1f5a24] bg-[#1f5a24] text-white'
                        : 'border-forest/20 bg-white/70 text-forest hover:border-forest'
                    }`}
                  >
                    <CreditCard className="h-3.5 w-3.5" /> Online Payment
                  </button>
                </div>

                <button onClick={checkout} disabled={busy} className="btn btn-primary mt-4 w-full disabled:opacity-60">
                  {busy
                    ? 'Placing order…'
                    : paymentMethod === 'Cash on Delivery'
                      ? 'Place COD Order'
                      : 'Pay Online'}
                </button>
                <p className="mt-3 text-center text-[0.7rem] text-ink/45">
                  {paymentMethod === 'Cash on Delivery'
                    ? 'Pay with cash or UPI when your order arrives.'
                    : 'Online payments are processed securely by Razorpay.'}
                </p>
                <Note note={note} errMsg={errMsg} />
              </div>
            )}
          </m.aside>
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

function Note({ note, errMsg }) {
  const text = {
    setup: 'Online payment is being set up. Your bag is saved on this device — please check back soon to complete your order.',
    error: errMsg || "The payment didn't go through. Please try again, or contact us if money was deducted.",
  }[note]
  return (
    <AnimatePresence>
      {text && (
        <m.p initial={{ opacity: 0, y: -6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="mt-3 rounded-xl bg-mint px-4 py-3 text-center text-xs text-forest" role="status">
          {text}
        </m.p>
      )}
    </AnimatePresence>
  )
}
