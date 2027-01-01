import { useEffect, useState } from 'react'
import {
  ArrowRight,
  Boxes,
  IndianRupee,
  LogOut,
  Mail,
  Minus,
  Package,
  Plus,
  RefreshCw,
  Search,
  ShieldCheck,
  Users,
} from 'lucide-react'
import PageShell from './PageShell'
import { useAuth } from '../store/useAuth'
import { formatPrice } from '../config/site'

const ORDER_STATUSES = ['Pending', 'Confirmed', 'Processing', 'Shipped', 'Delivered', 'Cancelled']
const ENQUIRY_STATUSES = ['New', 'In Review', 'Resolved']

const STATUS_BADGE = {
  Pending: 'bg-[#f3dc8f]/60 text-[#14321c]',
  Confirmed: 'bg-[#DCE6D6] text-[#193D2D]',
  Processing: 'bg-[#DCE6D6] text-[#1f5a24]',
  Shipped: 'bg-[#1f5a24]/15 text-[#1f5a24]',
  Delivered: 'bg-[#1f5a24] text-white',
  Cancelled: 'bg-[#b3261e]/15 text-[#b3261e]',
  New: 'bg-[#f3dc8f]/70 text-[#14321c]',
  'In Review': 'bg-[#DCE6D6] text-[#193D2D]',
  Resolved: 'bg-[#1f5a24] text-white',
}

export default function AdminDashboard({ page = 'admin' }) {
  const { user, users, orders, enquiries, inventory, logout, updateOrderStatus, updateEnquiryStatus, updateInventoryItem, updateCustomer, refreshData } =
    useAuth()
  const [tab, setTab] = useState('overview') // 'overview' | 'orders' | 'inventory' | 'enquiries' | 'customers'
  const [query, setQuery] = useState('')
  const [statusFilter, setStatusFilter] = useState('All')
  const [syncing, setSyncing] = useState(false)
  const [selectedCustomer, setSelectedCustomer] = useState(null)
  const [editCust, setEditCust] = useState({ name: '', phone: '', address: '' })
  const [custMsg, setCustMsg] = useState('')

  useEffect(() => {
    if (user?.role === 'admin') {
      refreshData?.()
    }
  }, [user?.role, refreshData])

  const handleRefresh = async () => {
    setSyncing(true)
    try {
      await refreshData?.()
    } finally {
      setSyncing(false)
    }
  }

  if (!user || user.role !== 'admin') {
    return (
      <PageShell
        page={page}
        eyebrow="Restricted Console"
        intro="Administrator access is managed through the unified login page."
      >
        <div className="mx-auto max-w-lg rounded-3xl border border-[#14321c]/10 bg-white p-8 text-center shadow-[0_20px_50px_-30px_rgba(20,50,28,0.28)]">
          <div className="mx-auto grid h-14 w-14 place-items-center rounded-full bg-[#1f5a24] text-white">
            <ShieldCheck className="h-7 w-7" />
          </div>
          <h2 className="mt-5 font-serif text-3xl font-semibold text-forest">Admin Access Required</h2>
          {user && user.role !== 'admin' ? (
            <p className="mt-2 text-sm text-[#14321c]/70">
              Signed in as <strong>{user.email}</strong> (Customer). Sign in with an administrator account on the login page to access this console.
            </p>
          ) : (
            <p className="mt-2 text-sm text-[#14321c]/70">
              Please sign in on the unified login page with an administrator account to manage orders, inventory, and enquiries.
            </p>
          )}
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <a href="#/login" className="btn btn-primary">
              Go to Login <ArrowRight className="h-4 w-4" />
            </a>
            {user && user.role !== 'admin' && (
              <a href="#/dashboard" className="btn border border-[#14321c]/20 bg-white text-[#14321c] hover:bg-[#14321c]/5">
                My Dashboard
              </a>
            )}
          </div>
        </div>
      </PageShell>
    )
  }

  const revenue = orders.filter((o) => o.status !== 'Cancelled').reduce((sum, o) => sum + o.total, 0)
  const pendingOrders = orders.filter((o) => ['Pending', 'Confirmed', 'Processing'].includes(o.status)).length
  const completedOrders = orders.filter((o) => o.status === 'Delivered').length
  const totalStock = inventory.reduce((sum, item) => sum + item.stock, 0)
  const newEnquiries = enquiries.filter((e) => e.status === 'New').length
  const customerList = (() => {
    const byEmail = new Map()
    for (const u of users) {
      if (u.role !== 'admin' && u.email) {
        byEmail.set(u.email.toLowerCase(), u)
      }
    }
    for (const o of orders) {
      const em = (o.customerEmail || '').trim().toLowerCase()
      if (!em || byEmail.has(em)) continue
      byEmail.set(em, {
        id: o.userId || `cust-${em}`,
        name: o.customerName || em.split('@')[0],
        email: em,
        phone: o.phone || '',
        address: o.address || '',
        role: 'user',
        joinedAt: o.createdAt ? String(o.createdAt).slice(0, 10) : '',
      })
    }
    return Array.from(byEmail.values())
  })()

  const filteredOrders = orders.filter((o) => {
    const matchesStatus = statusFilter === 'All' || o.status === statusFilter
    const q = query.trim().toLowerCase()
    const matchesQuery =
      !q ||
      o.id.toLowerCase().includes(q) ||
      o.customerName.toLowerCase().includes(q) ||
      o.customerEmail.toLowerCase().includes(q)
    return matchesStatus && matchesQuery
  })

  return (
    <PageShell
      page={page}
      wide
      eyebrow="Store Administration"
      intro="Monitor orders, manage pack inventory, review wholesale enquiries, and view customer accounts."
    >
      {/* Top admin bar */}
      <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-[#14321c]/10 bg-white p-5">
        <div className="flex items-center gap-3">
          <div className="grid h-11 w-11 place-items-center rounded-full bg-[#1f5a24] text-white">
            <ShieldCheck className="h-5 w-5" />
          </div>
          <div>
            <p className="font-semibold text-[#14321c]">{user.name}</p>
            <p className="text-xs text-[#14321c]/65">{user.email} • Administrator</p>
          </div>
        </div>
        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={handleRefresh}
            disabled={syncing}
            className="btn h-10 border border-[#14321c]/20 bg-white px-4 text-xs font-bold text-[#14321c] hover:bg-[#14321c]/5 disabled:opacity-60"
          >
            <RefreshCw className={`h-3.5 w-3.5 ${syncing ? 'animate-spin' : ''}`} /> {syncing ? 'Syncing…' : 'Refresh'}
          </button>
          <a href="#/dashboard" className="btn h-10 border border-[#14321c]/20 bg-white px-4 text-xs font-bold text-[#14321c] hover:bg-[#14321c]/5">
            Customer View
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
          { label: 'Total Revenue', value: formatPrice(revenue), sub: `${orders.length} orders • ${completedOrders} completed`, icon: IndianRupee },
          { label: 'Pending / Active', value: pendingOrders, sub: `${completedOrders} delivered`, icon: Package },
          { label: 'Inventory Units', value: totalStock, sub: `${inventory.length} pack variants`, icon: Boxes },
          { label: 'Customers & Enquiries', value: customerList.length, sub: `${enquiries.length} enquiries (${newEnquiries} new)`, icon: Mail },
        ].map(({ label, value, sub, icon: Icon }) => (
          <div key={label} className="rounded-2xl border border-[#14321c]/10 bg-white p-5">
            <div className="flex items-center justify-between">
              <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#14321c]/60">{label}</p>
              <Icon className="h-4 w-4 text-[#1f5a24]" />
            </div>
            <p className="mt-2 font-serif text-3xl font-semibold text-forest">{value}</p>
            <p className="mt-1 text-xs text-[#14321c]/55">{sub}</p>
          </div>
        ))}
      </div>

      {/* Navigation tabs */}
      <div className="mt-8 flex flex-wrap gap-2 border-b border-[#14321c]/10 pb-3">
        {[
          ['overview', 'Overview'],
          ['orders', `Orders (${orders.length})`],
          ['inventory', 'Inventory'],
          ['enquiries', `Enquiries (${enquiries.length})`],
          ['customers', `Customers (${customerList.length})`],
        ].map(([id, label]) => (
          <button
            key={id}
            type="button"
            onClick={() => setTab(id)}
            className={`rounded-full px-5 py-2 text-sm font-bold transition-colors ${
              tab === id ? 'bg-[#1f5a24] text-white' : 'bg-white text-[#14321c]/75 hover:text-[#14321c]'
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      {/* Overview Tab */}
      {tab === 'overview' && (
        <div className="mt-6 grid gap-6 lg:grid-cols-2">
          <div className="rounded-2xl border border-[#14321c]/10 bg-white p-6">
            <div className="flex items-center justify-between">
              <h2 className="font-serif text-2xl font-semibold text-forest">Recent Orders</h2>
              <button type="button" onClick={() => setTab('orders')} className="text-xs font-bold text-[#1f5a24] hover:underline">
                View all
              </button>
            </div>
            <div className="mt-4 divide-y divide-[#14321c]/10">
              {orders.slice(0, 4).map((o) => (
                <div key={o.id} className="flex items-center justify-between gap-3 py-3.5">
                  <div>
                    <p className="font-semibold text-[#14321c]">
                      {o.id} <span className="font-normal text-[#14321c]/65">• {o.customerName}</span>
                    </p>
                    <p className="text-xs text-[#14321c]/60">{o.items.map((i) => `${i.qty}× ${i.variant}`).join(', ')}</p>
                  </div>
                  <div className="text-right">
                    <p className="font-semibold text-forest">{formatPrice(o.total)}</p>
                    <span className={`mt-1 inline-block rounded-full px-2.5 py-0.5 text-[0.68rem] font-bold ${STATUS_BADGE[o.status]}`}>
                      {o.status}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-2xl border border-[#14321c]/10 bg-white p-6">
            <div className="flex items-center justify-between">
              <h2 className="font-serif text-2xl font-semibold text-forest">Latest Enquiries</h2>
              <button type="button" onClick={() => setTab('enquiries')} className="text-xs font-bold text-[#1f5a24] hover:underline">
                View all
              </button>
            </div>
            <div className="mt-4 divide-y divide-[#14321c]/10">
              {enquiries.slice(0, 4).map((enq) => (
                <div key={enq.id} className="py-3.5">
                  <div className="flex items-center justify-between gap-2">
                    <p className="font-semibold text-[#14321c]">{enq.name}</p>
                    <span className={`rounded-full px-2.5 py-0.5 text-[0.68rem] font-bold ${STATUS_BADGE[enq.status]}`}>{enq.status}</span>
                  </div>
                  <p className="mt-0.5 text-xs font-semibold text-[#1f5a24]">{enq.subject}</p>
                  <p className="mt-1 line-clamp-2 text-xs text-[#14321c]/70">{enq.message}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Orders Tab */}
      {tab === 'orders' && (
        <div className="mt-6 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#14321c]/10 bg-white p-4">
            <div className="relative flex-1 min-w-[220px]">
              <Search className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#14321c]/45" />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search order ID, customer name, or email..."
                className="w-full rounded-full border border-[#14321c]/15 bg-[#F5F3EB]/60 py-2.5 pl-10 pr-4 text-sm outline-none focus:border-[#1f5a24]"
              />
            </div>
            <div className="flex flex-wrap gap-1.5">
              {['All', ...ORDER_STATUSES].map((s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => setStatusFilter(s)}
                  className={`rounded-full px-3.5 py-1.5 text-xs font-bold ${
                    statusFilter === s ? 'bg-[#1f5a24] text-white' : 'bg-[#F5F3EB] text-[#14321c]/75 hover:text-[#14321c]'
                  }`}
                >
                  {s}
                </button>
              ))}
            </div>
          </div>

          <div className="overflow-x-auto rounded-2xl border border-[#14321c]/10 bg-white">
            <table className="w-full min-w-[720px] text-left text-sm">
              <thead className="border-b border-[#14321c]/10 bg-[#F5F3EB]/70 text-xs uppercase tracking-wider text-[#14321c]/65">
                <tr>
                  <th className="px-5 py-3.5">Order</th>
                  <th className="px-5 py-3.5">Customer</th>
                  <th className="px-5 py-3.5">Items</th>
                  <th className="px-5 py-3.5">Total</th>
                  <th className="px-5 py-3.5">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#14321c]/10">
                {filteredOrders.map((o) => (
                  <tr key={o.id} className="hover:bg-[#F5F3EB]/40">
                    <td className="px-5 py-4 align-top">
                      <p className="font-semibold text-forest">{o.id}</p>
                      <p className="text-xs text-[#14321c]/55">
                        {new Date(o.createdAt).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}
                      </p>
                    </td>
                    <td className="px-5 py-4 align-top">
                      <p className="font-semibold text-[#14321c]">{o.customerName}</p>
                      <p className="text-xs text-[#14321c]/60">{o.customerEmail}</p>
                    </td>
                    <td className="px-5 py-4 align-top text-xs text-[#14321c]/80">
                      {o.items.map((i) => (
                        <p key={i.id}>
                          {i.qty} × {i.variant}
                        </p>
                      ))}
                    </td>
                    <td className="px-5 py-4 align-top font-semibold text-forest">
                      <p>{formatPrice(o.total)}</p>
                      <p className="mt-0.5 text-[0.7rem] font-normal text-[#14321c]/65">
                        {o.paymentMethod} • {o.paymentStatus || 'Pending'}
                      </p>
                      {o.transactionId && <p className="text-[0.65rem] font-normal text-[#14321c]/50">{o.transactionId}</p>}
                    </td>
                    <td className="px-5 py-4 align-top">
                      <select
                        aria-label={`Status for ${o.id}`}
                        value={o.status}
                        onChange={(e) => updateOrderStatus(o.id, e.target.value)}
                        className={`rounded-full border border-[#14321c]/15 px-3 py-1.5 text-xs font-bold outline-none ${STATUS_BADGE[o.status]}`}
                      >
                        {ORDER_STATUSES.map((st) => (
                          <option key={st} value={st} className="bg-white text-[#14321c]">
                            {st}
                          </option>
                        ))}
                      </select>
                    </td>
                  </tr>
                ))}
                {filteredOrders.length === 0 && (
                  <tr>
                    <td colSpan={5} className="px-5 py-10 text-center text-sm text-[#14321c]/60">
                      No orders match your filter.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Inventory Tab */}
      {tab === 'inventory' && (
        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          {inventory.map((item) => (
            <div key={item.id} className="flex flex-col justify-between gap-4 rounded-2xl border border-[#14321c]/10 bg-white p-6">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="eyebrow">Pack of {item.variant}</p>
                  <h3 className="mt-1 font-serif text-2xl font-semibold text-forest">{item.name}</h3>
                  <p className="mt-1 text-sm font-semibold text-[#14321c]/75">{formatPrice(item.price)} per pack</p>
                </div>
                <button
                  type="button"
                  onClick={() => updateInventoryItem(item.id, { active: !item.active })}
                  className={`rounded-full px-3.5 py-1 text-xs font-bold ${
                    item.active ? 'bg-[#DCE6D6] text-[#193D2D]' : 'bg-[#14321c]/10 text-[#14321c]/60'
                  }`}
                >
                  {item.active ? 'Active' : 'Paused'}
                </button>
              </div>
              <div className="flex items-center justify-between border-t border-[#14321c]/10 pt-4">
                <span className="text-xs font-bold uppercase tracking-wider text-[#14321c]/60">Available Stock</span>
                <div className="inline-flex items-center gap-2 rounded-full border border-[#14321c]/15 bg-[#F5F3EB] px-2 py-1">
                  <button
                    type="button"
                    onClick={() => updateInventoryItem(item.id, { stock: Math.max(0, item.stock - 5) })}
                    aria-label={`Decrease stock for ${item.variant}`}
                    className="grid h-7 w-7 place-items-center rounded-full bg-white text-[#14321c] hover:bg-[#DCE6D6]"
                  >
                    <Minus className="h-3.5 w-3.5" />
                  </button>
                  <span className="min-w-10 text-center text-sm font-bold tabular-nums text-[#14321c]">{item.stock}</span>
                  <button
                    type="button"
                    onClick={() => updateInventoryItem(item.id, { stock: item.stock + 5 })}
                    aria-label={`Increase stock for ${item.variant}`}
                    className="grid h-7 w-7 place-items-center rounded-full bg-white text-[#14321c] hover:bg-[#DCE6D6]"
                  >
                    <Plus className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Enquiries Tab */}
      {tab === 'enquiries' && (
        <div className="mt-6 space-y-4">
          {enquiries.map((enq) => (
            <div key={enq.id} className="rounded-2xl border border-[#14321c]/10 bg-white p-6">
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-xs font-bold text-[#14321c]/55">{enq.id}</span>
                    <span className="rounded-full bg-[#F5F3EB] px-2.5 py-0.5 text-xs font-semibold text-[#14321c]/75">{enq.type}</span>
                    <span className={`rounded-full px-2.5 py-0.5 text-xs font-bold ${STATUS_BADGE[enq.status]}`}>{enq.status}</span>
                  </div>
                  <h3 className="mt-2 font-serif text-2xl font-semibold text-forest">{enq.subject}</h3>
                  <p className="text-xs text-[#14321c]/65">
                    From <strong>{enq.name}</strong> ({enq.email || 'no email'}) •{' '}
                    {new Date(enq.createdAt).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}
                  </p>
                </div>
                <select
                  aria-label={`Status for enquiry ${enq.id}`}
                  value={enq.status}
                  onChange={(e) => updateEnquiryStatus(enq.id, e.target.value)}
                  className="rounded-full border border-[#14321c]/20 bg-[#F5F3EB] px-3.5 py-1.5 text-xs font-bold text-[#14321c] outline-none"
                >
                  {ENQUIRY_STATUSES.map((st) => (
                    <option key={st} value={st}>
                      {st}
                    </option>
                  ))}
                </select>
              </div>
              {enq.message && <p className="mt-3 text-sm leading-relaxed text-[#14321c]/80">{enq.message}</p>}
            </div>
          ))}
        </div>
      )}

      {/* Customers Tab */}
      {tab === 'customers' && (
        <div className="mt-6 space-y-6">
          <div className="overflow-x-auto rounded-2xl border border-[#14321c]/10 bg-white">
            <table className="w-full min-w-[680px] text-left text-sm">
              <thead className="border-b border-[#14321c]/10 bg-[#F5F3EB]/70 text-xs uppercase tracking-wider text-[#14321c]/65">
                <tr>
                  <th className="px-5 py-3.5">Customer</th>
                  <th className="px-5 py-3.5">Phone</th>
                  <th className="px-5 py-3.5">Joined</th>
                  <th className="px-5 py-3.5">Orders</th>
                  <th className="px-5 py-3.5">Total Spent</th>
                  <th className="px-5 py-3.5">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#14321c]/10">
                {customerList.map((c) => {
                  const custOrders = orders.filter((o) => o.userId === c.id || o.customerEmail?.toLowerCase() === c.email.toLowerCase())
                  const spent = custOrders.filter((o) => o.status !== 'Cancelled').reduce((s, o) => s + o.total, 0)
                  return (
                    <tr key={c.id} className="hover:bg-[#F5F3EB]/40">
                      <td className="px-5 py-4">
                        <p className="flex items-center gap-2 font-semibold text-[#14321c]">
                          <Users className="h-3.5 w-3.5 text-[#1f5a24]" /> {c.name}
                        </p>
                        <p className="text-xs text-[#14321c]/60">{c.email}</p>
                      </td>
                      <td className="px-5 py-4 text-xs text-[#14321c]/75">{c.phone || '—'}</td>
                      <td className="px-5 py-4 text-xs text-[#14321c]/75">{c.joinedAt}</td>
                      <td className="px-5 py-4 font-semibold text-[#14321c]">{custOrders.length}</td>
                      <td className="px-5 py-4 font-semibold text-forest">{formatPrice(spent)}</td>
                      <td className="px-5 py-4">
                        <button
                          type="button"
                          onClick={() => {
                            setSelectedCustomer(c)
                            setEditCust({ name: c.name || '', phone: c.phone || '', address: c.address || '' })
                            setCustMsg('')
                          }}
                          className="rounded-full bg-[#DCE6D6]/70 px-3 py-1 text-xs font-bold text-[#193D2D] hover:bg-[#DCE6D6]"
                        >
                          Manage & Orders
                        </button>
                      </td>
                    </tr>
                  )
                })}
                {customerList.length === 0 && (
                  <tr>
                    <td colSpan={6} className="px-5 py-10 text-center text-sm text-[#14321c]/60">
                      No registered customers yet.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

          {selectedCustomer && (
            <div className="grid gap-6 rounded-2xl border border-[#14321c]/10 bg-white p-6 lg:grid-cols-2">
              <form
                onSubmit={async (e) => {
                  e.preventDefault()
                  const res = await updateCustomer(selectedCustomer.id, {
                    name: editCust.name.trim() || selectedCustomer.name,
                    phone: editCust.phone.trim(),
                    address: editCust.address.trim(),
                  })
                  setCustMsg(res?.ok ? 'Customer updated.' : res?.error || 'Update failed.')
                }}
                className="space-y-3"
              >
                <div className="flex items-center justify-between">
                  <h3 className="font-serif text-2xl font-semibold text-forest">Edit Customer</h3>
                  <button type="button" onClick={() => setSelectedCustomer(null)} className="text-xs font-bold text-[#14321c]/60 hover:text-[#14321c]">
                    Close
                  </button>
                </div>
                <p className="text-xs text-[#14321c]/65">{selectedCustomer.email}</p>
                <label className="block text-xs font-bold text-[#14321c]">
                  Name
                  <input
                    type="text"
                    value={editCust.name}
                    onChange={(e) => setEditCust((s) => ({ ...s, name: e.target.value }))}
                    className="mt-1 w-full rounded-[10px] border border-[#14321c]/20 px-3 py-2 text-sm"
                  />
                </label>
                <label className="block text-xs font-bold text-[#14321c]">
                  Phone
                  <input
                    type="tel"
                    value={editCust.phone}
                    onChange={(e) => setEditCust((s) => ({ ...s, phone: e.target.value }))}
                    className="mt-1 w-full rounded-[10px] border border-[#14321c]/20 px-3 py-2 text-sm"
                  />
                </label>
                <label className="block text-xs font-bold text-[#14321c]">
                  Address
                  <textarea
                    rows={2}
                    value={editCust.address}
                    onChange={(e) => setEditCust((s) => ({ ...s, address: e.target.value }))}
                    className="mt-1 w-full rounded-[10px] border border-[#14321c]/20 px-3 py-2 text-sm"
                  />
                </label>
                <div className="flex items-center gap-3">
                  <button type="submit" className="btn btn-primary h-10 px-5 text-xs">
                    Save Customer
                  </button>
                  {custMsg && <span className="text-xs font-semibold text-[#1f5a24]">{custMsg}</span>}
                </div>
              </form>

              <div>
                <h3 className="font-serif text-2xl font-semibold text-forest">Customer Order History</h3>
                <div className="mt-3 max-h-72 space-y-2.5 overflow-y-auto">
                  {orders
                    .filter((o) => o.userId === selectedCustomer.id || o.customerEmail?.toLowerCase() === selectedCustomer.email.toLowerCase())
                    .map((o) => (
                      <div key={o.id} className="flex items-center justify-between rounded-xl border border-[#14321c]/10 bg-[#F5F3EB]/60 p-3 text-xs">
                        <div>
                          <p className="font-bold text-forest">{o.id}</p>
                          <p className="text-[#14321c]/65">{o.items.map((i) => `${i.qty}× ${i.variant}`).join(', ')}</p>
                        </div>
                        <div className="text-right">
                          <p className="font-bold text-forest">{formatPrice(o.total)}</p>
                          <span className={`mt-1 inline-block rounded-full px-2 py-0.5 text-[0.65rem] font-bold ${STATUS_BADGE[o.status]}`}>
                            {o.status}
                          </span>
                        </div>
                      </div>
                    ))}
                </div>
              </div>
            </div>
          )}
        </div>
      )}
    </PageShell>
  )
}
