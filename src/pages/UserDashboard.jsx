import { useState } from 'react'
import { ArrowRight, CheckCircle2, LogOut, MapPin, Package, RefreshCw, ShoppingBag, Truck, User } from 'lucide-react'
import PageShell from './PageShell'
import { useAuth } from '../store/useAuth'
import { useCart } from '../store/useCart'
import { formatPrice } from '../config/site'

const STATUS_STYLE = {
  Pending: 'bg-[#f3dc8f]/50 text-[#14321c]',
  Confirmed: 'bg-[#DCE6D6] text-[#193D2D]',
  Processing: 'bg-[#DCE6D6] text-[#1f5a24]',
  Shipped: 'bg-[#1f5a24]/15 text-[#1f5a24]',
  Delivered: 'bg-[#1f5a24] text-white',
  Cancelled: 'bg-[#b3261e]/15 text-[#b3261e]',
}

export default function UserDashboard({ page = 'dashboard' }) {
  const { user, orders, logout, updateProfile } = useAuth()
  const { add, setOpen, count } = useCart()
  const [tab, setTab] = useState('orders') // 'orders' | 'profile'
  const [name, setName] = useState(user?.name || '')
  const [phone, setPhone] = useState(user?.phone || '')
  const [address, setAddress] = useState(user?.address || '')
  const [saved, setSaved] = useState(false)

  if (!user) {
    return (
      <PageShell page={page} eyebrow="Customer portal" intro="Sign in to view your orders, track deliveries, and manage your shipping address.">
        <div className="rounded-3xl border border-[#14321c]/10 bg-white p-8 text-center shadow-[0_20px_50px_-30px_rgba(20,50,28,0.28)]">
          <div className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-[#DCE6D6] text-[#193D2D]">
            <User className="h-7 w-7" />
          </div>
          <h2 className="mt-5 font-serif text-3xl font-semibold text-forest">Sign in to your account</h2>
          <p className="mx-auto mt-2 max-w-md text-sm text-[#14321c]/70">
            Access your personal order history, one-click reorders, and saved delivery preferences.
          </p>
          <a href="#/login" className="btn btn-primary mt-6">
            Go to Login <ArrowRight className="h-4 w-4" />
          </a>
        </div>
      </PageShell>
    )
  }

  const myOrders = orders.filter((o) => o.userId === user.id || o.customerEmail?.toLowerCase() === user.email.toLowerCase())
  const totalSpent = myOrders.filter((o) => o.status !== 'Cancelled').reduce((sum, o) => sum + o.total, 0)
  const activeCount = myOrders.filter((o) => ['Pending', 'Confirmed', 'Processing', 'Shipped'].includes(o.status)).length
  const totalJars = myOrders.reduce(
    (sum, o) => sum + o.items.reduce((s, i) => s + Number(String(i.variant).split(' ')[0] || 1) * i.qty, 0),
    0,
  )

  const handleReorder = (order) => {
    order.items.forEach((item) => add(item.id, item.qty))
    setOpen(true)
  }

  const handleSaveProfile = (e) => {
    e.preventDefault()
    updateProfile({ name: name.trim() || user.name, phone: phone.trim(), address: address.trim() })
    setSaved(true)
    setTimeout(() => setSaved(false), 2500)
  }

  const inputCls =
    'mt-1.5 w-full rounded-[12px] border border-[#14321c]/20 bg-white px-4 py-3 text-sm text-[#14321c] outline-none focus:border-[#2d7a2c] focus:ring-2 focus:ring-[#2d7a2c]/20'

  return (
    <PageShell
      page={page}
      wide
      eyebrow="Customer Dashboard"
      intro={`Welcome back, ${user.name}. Manage your INHALE orders, bag, and delivery details.`}
    >
      {/* Top action bar */}
      <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-[#14321c]/10 bg-white p-5">
        <div className="flex items-center gap-3.5">
          <div className="grid h-12 w-12 place-items-center rounded-full bg-[#1f5a24] text-lg font-bold text-white">
            {user.name.charAt(0).toUpperCase()}
          </div>
          <div>
            <p className="font-semibold text-[#14321c]">{user.name}</p>
            <p className="text-xs text-[#14321c]/65">{user.email}</p>
          </div>
        </div>
        <div className="flex flex-wrap items-center gap-2.5">
          {user.role === 'admin' && (
            <a href="#/admin" className="btn h-10 bg-[#f3dc8f] px-4 text-xs font-bold text-[#14321c] hover:bg-[#ecd074]">
              Open Admin Console
            </a>
          )}
          <button
            type="button"
            onClick={() => setOpen(true)}
            className="btn h-10 border border-[#14321c]/20 bg-white px-4 text-xs font-bold text-[#14321c] hover:bg-[#14321c]/5"
          >
            <ShoppingBag className="h-3.5 w-3.5" /> Bag ({count})
          </button>
          <a href="#/shop" className="btn h-10 bg-[#1f5a24] px-4 text-xs font-bold text-white hover:bg-[#2a6e2f]">
            Shop packs
          </a>
          <button
            type="button"
            onClick={() => {
              logout()
              window.location.hash = '#/login'
            }}
            className="btn h-10 border border-[#14321c]/15 px-4 text-xs font-bold text-[#14321c]/80 hover:bg-[#b3261e]/10 hover:text-[#b3261e]"
          >
            <LogOut className="h-3.5 w-3.5" /> Sign out
          </button>
        </div>
      </div>

      {/* KPI cards */}
      <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {[
          { label: 'Total Orders', value: myOrders.length, icon: Package },
          { label: 'Active Shipments', value: activeCount, icon: Truck },
          { label: 'Jars Ordered', value: totalJars, icon: CheckCircle2 },
          { label: 'Total Spent', value: formatPrice(totalSpent), icon: ShoppingBag },
        ].map(({ label, value, icon: Icon }) => (
          <div key={label} className="rounded-2xl border border-[#14321c]/10 bg-white p-5">
            <div className="flex items-center justify-between">
              <p className="text-xs font-bold uppercase tracking-[0.15em] text-[#14321c]/60">{label}</p>
              <Icon className="h-4 w-4 text-[#1f5a24]" />
            </div>
            <p className="mt-2 font-serif text-3xl font-semibold text-forest">{value}</p>
          </div>
        ))}
      </div>

      {/* Tabs */}
      <div className="mt-8 flex gap-2 border-b border-[#14321c]/10 pb-3">
        <button
          type="button"
          onClick={() => setTab('orders')}
          className={`rounded-full px-5 py-2 text-sm font-bold transition-colors ${
            tab === 'orders' ? 'bg-[#1f5a24] text-white' : 'bg-white text-[#14321c]/75 hover:text-[#14321c]'
          }`}
        >
          My Orders ({myOrders.length})
        </button>
        <button
          type="button"
          onClick={() => {
            setName(user.name || '')
            setPhone(user.phone || '')
            setAddress(user.address || '')
            setTab('profile')
          }}
          className={`rounded-full px-5 py-2 text-sm font-bold transition-colors ${
            tab === 'profile' ? 'bg-[#1f5a24] text-white' : 'bg-white text-[#14321c]/75 hover:text-[#14321c]'
          }`}
        >
          Profile & Delivery
        </button>
      </div>

      {tab === 'orders' ? (
        <div className="mt-6 space-y-4">
          {myOrders.length === 0 ? (
            <div className="rounded-3xl border border-[#14321c]/10 bg-white p-10 text-center">
              <p className="font-serif text-2xl text-forest">No orders yet</p>
              <p className="mt-2 text-sm text-[#14321c]/65">Explore our herbal inhaler packs and place your first order.</p>
              <a href="#/shop" className="btn btn-primary mt-5">
                Browse packs <ArrowRight className="h-4 w-4" />
              </a>
            </div>
          ) : (
            myOrders.map((order) => (
              <div key={order.id} className="rounded-2xl border border-[#14321c]/10 bg-white p-6">
                <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[#14321c]/10 pb-4">
                  <div>
                    <div className="flex flex-wrap items-center gap-2.5">
                      <p className="font-serif text-2xl font-semibold text-forest">{order.id}</p>
                      <span className={`rounded-full px-3 py-1 text-xs font-bold ${STATUS_STYLE[order.status] || 'bg-[#DCE6D6] text-[#193D2D]'}`}>
                        {order.status}
                      </span>
                    </div>
                    <p className="mt-1 text-xs text-[#14321c]/60">
                      Placed on {new Date(order.createdAt).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })} •{' '}
                      {order.paymentMethod} ({order.paymentStatus || 'Pending'})
                      {order.transactionId ? ` • TXN: ${order.transactionId}` : ''}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="text-xs uppercase tracking-wider text-[#14321c]/55">Order Total</p>
                    <p className="font-serif text-2xl font-semibold text-forest">{formatPrice(order.total)}</p>
                  </div>
                </div>

                <div className="mt-4 flex flex-wrap items-center justify-between gap-4">
                  <div className="space-y-1.5 text-sm text-[#14321c]/85">
                    {order.items.map((item) => (
                      <p key={item.id}>
                        <span className="font-semibold">{item.qty} ×</span> {item.name} ({item.variant}) — {formatPrice(item.price * item.qty)}
                      </p>
                    ))}
                    {order.address && (
                      <p className="flex items-center gap-1.5 pt-1 text-xs text-[#14321c]/60">
                        <MapPin className="h-3.5 w-3.5 shrink-0" /> {order.address}
                      </p>
                    )}
                  </div>
                  <button
                    type="button"
                    onClick={() => handleReorder(order)}
                    className="btn h-10 border border-[#1f5a24]/30 bg-[#DCE6D6]/50 px-4 text-xs font-bold text-[#193D2D] hover:bg-[#DCE6D6]"
                  >
                    <RefreshCw className="h-3.5 w-3.5" /> Reorder
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      ) : (
        <form onSubmit={handleSaveProfile} className="mt-6 max-w-2xl rounded-2xl border border-[#14321c]/10 bg-white p-6 sm:p-8">
          <h2 className="font-serif text-2xl font-semibold text-forest">Personal & Delivery Details</h2>
          <p className="mt-1 text-sm text-[#14321c]/65">Used to pre-fill your checkout and order confirmations.</p>
          <div className="mt-5 grid gap-4 sm:grid-cols-2">
            <label className="block text-sm font-semibold text-[#14321c]">
              Full name
              <input type="text" value={name} onChange={(e) => setName(e.target.value)} className={inputCls} />
            </label>
            <label className="block text-sm font-semibold text-[#14321c]">
              Phone number
              <input type="tel" value={phone} onChange={(e) => setPhone(e.target.value)} className={inputCls} />
            </label>
            <label className="block text-sm font-semibold text-[#14321c] sm:col-span-2">
              Delivery address
              <textarea rows={3} value={address} onChange={(e) => setAddress(e.target.value)} className={inputCls} />
            </label>
          </div>
          <div className="mt-5 flex items-center gap-4">
            <button type="submit" className="btn btn-primary h-11 px-6 text-sm">
              Save changes
            </button>
            {saved && (
              <span role="status" className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1f5a24]">
                <CheckCircle2 className="h-4 w-4" /> Saved
              </span>
            )}
          </div>
        </form>
      )}
    </PageShell>
  )
}
