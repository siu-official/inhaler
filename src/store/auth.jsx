import { useCallback, useEffect, useMemo, useState } from 'react'
import { AuthCtx } from './useAuth'
import { CONTACT, PACKS } from '../config/site'
import { isSupabaseConfigured, supabase } from '../lib/supabase'

const KEYS = {
  session: 'inhale.session.v1',
  users: 'inhale.users.v1',
  orders: 'inhale.orders.v1',
  enquiries: 'inhale.enquiries.v1',
  inventory: 'inhale.inventory.v1',
}

const ADMIN_PASSWORD = import.meta.env.VITE_ADMIN_PASSWORD || 'SVS@Inhale2027'

function hashSecret(str) {
  let h = 2166136261
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i)
    h = Math.imul(h, 16777619)
  }
  return `h_${(h >>> 0).toString(16)}`
}

const ADMIN_HASH = hashSecret(ADMIN_PASSWORD)

const INITIAL_USERS = [
  {
    id: 'usr-admin',
    name: CONTACT.company,
    email: CONTACT.email,
    passwordHash: ADMIN_HASH,
    role: 'admin',
    phone: CONTACT.phone,
    address: CONTACT.address || CONTACT.location,
    joinedAt: new Date().toISOString().slice(0, 10),
  },
]

const INITIAL_INVENTORY = PACKS.map((p) => ({
  id: p.id,
  name: p.name,
  variant: p.variant,
  jars: p.jars,
  price: p.price,
  stock: 0,
  active: true,
}))

function readStore(key, fallback) {
  try {
    const raw = localStorage.getItem(key)
    return raw ? JSON.parse(raw) : fallback
  } catch {
    return fallback
  }
}

function writeStore(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value))
  } catch {
    /* storage unavailable */
  }
}

function sanitize(u) {
  if (!u) return null
  const { passwordHash: _ph, password: _pw, ...safe } = u
  return safe
}

export function AuthProvider({ children }) {
  const [users, setUsers] = useState(() => (isSupabaseConfigured ? [] : readStore(KEYS.users, INITIAL_USERS)))
  const [sessionId, setSessionId] = useState(() => (isSupabaseConfigured ? null : readStore(KEYS.session, null)))
  const [sbUser, setSbUser] = useState(null)
  const [orders, setOrders] = useState(() => (isSupabaseConfigured ? [] : readStore(KEYS.orders, [])))
  const [enquiries, setEnquiries] = useState(() => (isSupabaseConfigured ? [] : readStore(KEYS.enquiries, [])))
  const [inventory, setInventory] = useState(() => readStore(KEYS.inventory, INITIAL_INVENTORY))

  useEffect(() => {
    if (!isSupabaseConfigured) writeStore(KEYS.users, users)
  }, [users])
  useEffect(() => {
    if (!isSupabaseConfigured) writeStore(KEYS.session, sessionId)
  }, [sessionId])
  useEffect(() => {
    if (!isSupabaseConfigured) writeStore(KEYS.orders, orders)
  }, [orders])
  useEffect(() => {
    if (!isSupabaseConfigured) writeStore(KEYS.enquiries, enquiries)
  }, [enquiries])
  useEffect(() => {
    writeStore(KEYS.inventory, inventory)
  }, [inventory])

  const loadProfileFromSupabase = useCallback(async (authUser) => {
    if (!supabase || !authUser) {
      setSbUser(null)
      return null
    }
    const email = (authUser.email || '').toLowerCase()
    const { data: row, error } = await supabase.from('users').select('*').eq('email', email).maybeSingle()

    const fallbackRole =
      authUser.app_metadata?.role === 'admin' ||
      authUser.user_metadata?.role === 'admin' ||
      email === CONTACT.email.toLowerCase()
        ? 'admin'
        : 'user'

    if (row) {
      const profile = sanitize({
        id: row.id,
        name: row.name,
        email: row.email,
        role: row.role || fallbackRole,
        phone: row.phone || '',
        address: row.address || '',
        joinedAt: row.joined_at ? String(row.joined_at).slice(0, 10) : '',
      })
      setSbUser(profile)
      return profile
    }

    const fallbackName = authUser.user_metadata?.name || authUser.user_metadata?.full_name || email.split('@')[0]
    if (!error) {
      const newRow = {
        id: authUser.id,
        name: fallbackName,
        email,
        password_hash: 'supabase_auth',
        role: fallbackRole,
        phone: authUser.user_metadata?.phone || '',
        address: '',
      }
      await supabase.from('users').upsert(newRow, { onConflict: 'email' })
    }

    const profile = sanitize({
      id: authUser.id,
      name: fallbackName,
      email,
      role: fallbackRole,
      phone: authUser.user_metadata?.phone || '',
      address: '',
      joinedAt: new Date().toISOString().slice(0, 10),
    })
    setSbUser(profile)
    return profile
  }, [])

  const syncSupabaseData = useCallback(async (activeUser) => {
    if (!supabase) return
    const { data: prodRows } = await supabase.from('products').select('*').order('jars', { ascending: true })
    if (Array.isArray(prodRows) && prodRows.length > 0) {
      setInventory(
        prodRows.map((p) => ({
          id: p.id,
          name: p.name,
          variant: p.variant,
          jars: p.jars,
          price: p.price,
          stock: p.stock ?? 0,
          active: p.active ?? true,
        })),
      )
    }

    if (!activeUser) {
      setOrders([])
      setEnquiries([])
      setUsers([])
      return
    }

    const orderQuery =
      activeUser.role === 'admin'
        ? supabase.from('orders').select('*, order_items(*)').order('created_at', { ascending: false })
        : supabase
            .from('orders')
            .select('*, order_items(*)')
            .eq('customer_email', activeUser.email)
            .order('created_at', { ascending: false })

    const { data: orderRows } = await orderQuery
    if (Array.isArray(orderRows)) {
      setOrders(
        orderRows.map((o) => ({
          id: o.id,
          userId: o.user_id,
          customerName: o.customer_name,
          customerEmail: o.customer_email,
          phone: o.phone || '',
          address: o.address || '',
          total: o.total,
          status: o.status,
          paymentMethod: o.payment_method,
          paymentStatus: o.payment_status || 'Pending',
          transactionId: o.transaction_id || '',
          razorpayOrderId: o.razorpay_order_id || '',
          createdAt: o.created_at,
          items: (o.order_items || []).map((i) => ({
            id: i.product_id,
            name: 'INHALE Herbal Inhaler',
            variant: i.variant,
            qty: i.qty,
            price: i.unit_price,
          })),
        })),
      )
    }

    if (activeUser.role === 'admin') {
      const [{ data: enqRows }, { data: userRows }] = await Promise.all([
        supabase.from('enquiries').select('*').order('created_at', { ascending: false }),
        supabase.from('users').select('id, name, email, role, phone, address, joined_at').order('joined_at', { ascending: false }),
      ])
      if (Array.isArray(enqRows)) {
        setEnquiries(
          enqRows.map((e) => ({
            id: e.id,
            name: e.name,
            email: e.email || '',
            type: e.type,
            subject: e.subject,
            message: e.message,
            status: e.status,
            createdAt: e.created_at,
          })),
        )
      }
      if (Array.isArray(userRows)) {
        setUsers(
          userRows.map((u) => ({
            id: u.id,
            name: u.name,
            email: u.email,
            role: u.role,
            phone: u.phone || '',
            address: u.address || '',
            joinedAt: u.joined_at ? String(u.joined_at).slice(0, 10) : '',
          })),
        )
      }
    }
  }, [])

  // Subscribe to Supabase Auth session
  useEffect(() => {
    if (!isSupabaseConfigured || !supabase) return
    let mounted = true
    const wasOAuthReturn =
      window.location.search.includes('oauth=1') ||
      window.location.hash.includes('access_token=') ||
      window.location.search.includes('code=')

    const finishOAuthRedirect = (profile) => {
      if (!profile || !wasOAuthReturn) return
      if (window.location.search) {
        history.replaceState(null, '', window.location.pathname)
      }
      window.location.hash = profile.role === 'admin' ? '#/admin' : '#/dashboard'
    }

    supabase.auth.getSession().then(async ({ data }) => {
      if (!mounted) return
      const profile = await loadProfileFromSupabase(data?.session?.user)
      if (mounted) {
        await syncSupabaseData(profile)
        finishOAuthRedirect(profile)
      }
    })

    const { data: sub } = supabase.auth.onAuthStateChange(async (event, session) => {
      if (!mounted) return
      const profile = await loadProfileFromSupabase(session?.user)
      if (mounted) {
        await syncSupabaseData(profile)
        if (event === 'SIGNED_IN') finishOAuthRedirect(profile)
      }
    })

    return () => {
      mounted = false
      sub?.subscription?.unsubscribe()
    }
  }, [loadProfileFromSupabase, syncSupabaseData])

  // Real-time sync when orders, products, or enquiries change in Supabase
  useEffect(() => {
    if (!isSupabaseConfigured || !supabase || !sbUser) return
    const channel = supabase
      .channel('inhale-live-sync')
      .on('postgres_changes', { event: '*', schema: 'public', table: 'orders' }, () => syncSupabaseData(sbUser))
      .on('postgres_changes', { event: '*', schema: 'public', table: 'order_items' }, () => syncSupabaseData(sbUser))
      .on('postgres_changes', { event: '*', schema: 'public', table: 'products' }, () => syncSupabaseData(sbUser))
      .on('postgres_changes', { event: '*', schema: 'public', table: 'enquiries' }, () => syncSupabaseData(sbUser))
      .subscribe()

    return () => {
      supabase.removeChannel(channel)
    }
  }, [sbUser, syncSupabaseData])

  const refreshData = useCallback(async () => {
    if (isSupabaseConfigured && supabase && sbUser) {
      await syncSupabaseData(sbUser)
    }
  }, [sbUser, syncSupabaseData])

  const user = useMemo(
    () => (isSupabaseConfigured ? sbUser : sanitize(users.find((u) => u.id === sessionId))),
    [sbUser, users, sessionId],
  )
  const safeUsers = useMemo(() => users.map(sanitize), [users])

  const login = useCallback(
    async (email, password) => {
      const normalized = String(email || '').trim().toLowerCase()
      if (!normalized || !password) return { ok: false, error: 'Please enter email and password.' }

      if (isSupabaseConfigured && supabase) {
        const { data, error } = await supabase.auth.signInWithPassword({ email: normalized, password })
        if (error) return { ok: false, error: error.message || 'Invalid email or password.' }
        const profile = await loadProfileFromSupabase(data.user)
        await syncSupabaseData(profile)
        return { ok: true, user: profile }
      }

      const pwHash = hashSecret(String(password || ''))
      const found = users.find(
        (u) => u.email.toLowerCase() === normalized && (u.passwordHash ? u.passwordHash === pwHash : u.password === password),
      )
      if (!found) return { ok: false, error: 'Invalid email or password.' }
      setSessionId(found.id)
      return { ok: true, user: sanitize(found) }
    },
    [users, loadProfileFromSupabase, syncSupabaseData],
  )

  const loginWithGoogle = useCallback(
    async ({ email = '', name = '', googleId = '' } = {}) => {
      if (isSupabaseConfigured && supabase && !email) {
        const { error } = await supabase.auth.signInWithOAuth({
          provider: 'google',
          options: { redirectTo: `${window.location.origin}/?oauth=1` },
        })
        if (error) return { ok: false, error: error.message }
        return { ok: true, redirected: true }
      }

      const normalized = String(email || '').trim().toLowerCase()
      if (!normalized || !normalized.includes('@')) {
        return { ok: false, error: 'Please enter a valid Google email address.' }
      }
      const existing = users.find((u) => u.email.toLowerCase() === normalized)
      if (existing) {
        const updated = {
          ...existing,
          name: existing.name || name?.trim() || normalized.split('@')[0],
          provider: 'google',
          googleId: googleId || existing.googleId || '',
        }
        setUsers((prev) => prev.map((u) => (u.id === existing.id ? updated : u)))
        setSessionId(existing.id)
        return { ok: true, user: sanitize(updated) }
      }
      const next = {
        id: `usr-${Date.now()}`,
        name: name?.trim() || normalized.split('@')[0],
        email: normalized,
        passwordHash: '',
        provider: 'google',
        googleId,
        role: 'user',
        phone: '',
        address: '',
        joinedAt: new Date().toISOString().slice(0, 10),
      }
      setUsers((prev) => [next, ...prev])
      setSessionId(next.id)
      return { ok: true, user: sanitize(next) }
    },
    [users],
  )

  const register = useCallback(
    async ({ name, email, password, phone = '', address = '' }) => {
      const normalized = String(email || '').trim().toLowerCase()
      if (!name?.trim() || !normalized || !password) {
        return { ok: false, error: 'Please fill in all required fields.' }
      }
      if (password.length < 6) {
        return { ok: false, error: 'Password must be at least 6 characters.' }
      }

      if (isSupabaseConfigured && supabase) {
        const { data, error } = await supabase.auth.signUp({
          email: normalized,
          password,
          options: { data: { name: name.trim(), phone: phone.trim() } },
        })
        if (error) return { ok: false, error: error.message }
        if (!data.session) {
          return { ok: false, error: 'Account created! Please verify your email before signing in.' }
        }
        const profile = await loadProfileFromSupabase(data.user)
        await syncSupabaseData(profile)
        return { ok: true, user: profile }
      }

      if (users.some((u) => u.email.toLowerCase() === normalized)) {
        return { ok: false, error: 'An account with this email already exists.' }
      }
      const next = {
        id: `usr-${Date.now()}`,
        name: name.trim(),
        email: normalized,
        passwordHash: hashSecret(password),
        role: 'user',
        phone: phone.trim(),
        address: address.trim(),
        joinedAt: new Date().toISOString().slice(0, 10),
      }
      setUsers((prev) => [next, ...prev])
      setSessionId(next.id)
      return { ok: true, user: sanitize(next) }
    },
    [users, loadProfileFromSupabase, syncSupabaseData],
  )

  const logout = useCallback(async () => {
    if (isSupabaseConfigured && supabase) {
      await supabase.auth.signOut()
      setSbUser(null)
    }
    setSessionId(null)
  }, [])

  const updateProfile = useCallback(
    async (patch) => {
      if (isSupabaseConfigured && supabase && sbUser) {
        await supabase.from('users').update(patch).eq('id', sbUser.id)
        setSbUser((prev) => (prev ? { ...prev, ...patch } : prev))
        return
      }
      if (!sessionId) return
      setUsers((prev) => prev.map((u) => (u.id === sessionId ? { ...u, ...patch } : u)))
    },
    [sessionId, sbUser],
  )

  const updateCustomer = useCallback(
    async (customerId, patch) => {
      if (isSupabaseConfigured && supabase) {
        const { error } = await supabase.from('users').update(patch).eq('id', customerId)
        if (error) return { ok: false, error: error.message }
        await syncSupabaseData(sbUser)
        return { ok: true }
      }
      setUsers((prev) => prev.map((u) => (u.id === customerId ? { ...u, ...patch } : u)))
      return { ok: true }
    },
    [sbUser, syncSupabaseData],
  )

  const placeOrder = useCallback(
    async ({ items, total, paymentMethod = 'Cash on Delivery', address, phone, customerName, customerEmail, idempotencyKey }) => {
      const payload = {
        items,
        total,
        paymentMethod,
        address: address || user?.address || 'Standard Delivery',
        phone: phone || user?.phone || '',
        customerName: customerName || user?.name || 'Guest',
        customerEmail: customerEmail || user?.email || '',
        idempotencyKey: idempotencyKey || `idem_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`,
      }

      if (isSupabaseConfigured && supabase) {
        const { data: sess } = await supabase.auth.getSession()
        const token = sess?.session?.access_token
        try {
          const res = await fetch('/api/orders/create', {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
              ...(token ? { Authorization: `Bearer ${token}` } : {}),
            },
            body: JSON.stringify(payload),
          })
          if (res.ok) {
            const data = await res.json()
            await syncSupabaseData(user)
            return {
              ...data.order,
              razorpayOrderId: data.razorpayOrderId || data.order?.razorpay_order_id || '',
            }
          }
        } catch {
          /* /api server unavailable, fall back to direct Supabase */
        }
      }

      const id = `INH-${Date.now().toString().slice(-6)}`
      const order = {
        id,
        userId: user?.id || null,
        customerName: payload.customerName,
        customerEmail: payload.customerEmail,
        phone: payload.phone,
        address: payload.address,
        items,
        total,
        status: 'Pending',
        paymentMethod,
        paymentStatus: 'Pending',
        transactionId: '',
        createdAt: new Date().toISOString(),
      }
      setOrders((prev) => [order, ...prev])
      const nextInventory = inventory.map((inv) => {
        const ordered = items.find((i) => i.id === inv.id)
        return ordered ? { ...inv, stock: Math.max(0, inv.stock - ordered.qty) } : inv
      })
      setInventory(nextInventory)

      if (isSupabaseConfigured && supabase) {
        const coreRow = {
          id: order.id,
          user_id: order.userId,
          customer_name: order.customerName,
          customer_email: order.customerEmail,
          phone: order.phone,
          address: order.address,
          total: order.total,
          status: order.status,
          payment_method: order.paymentMethod,
        }
        const { error: fullErr } = await supabase.from('orders').insert({
          ...coreRow,
          payment_status: order.paymentStatus,
          idempotency_key: payload.idempotencyKey,
        })
        if (fullErr) {
          const { error: coreErr } = await supabase.from('orders').insert(coreRow)
          if (coreErr) throw new Error(coreErr.message)
        }
        await supabase.from('order_items').insert(
          items.map((i) => ({
            order_id: order.id,
            product_id: i.id,
            variant: i.variant,
            qty: i.qty,
            unit_price: i.price,
          })),
        )
        await Promise.all(
          items.map((i) => {
            const updated = nextInventory.find((inv) => inv.id === i.id)
            if (!updated) return Promise.resolve()
            return supabase.from('products').update({ stock: updated.stock }).eq('id', i.id)
          }),
        )
        await syncSupabaseData(user)
      }
      return order
    },
    [user, inventory, syncSupabaseData],
  )

  const verifyPayment = useCallback(
    async ({ orderId, razorpayOrderId, razorpayPaymentId, razorpaySignature }) => {
      const res = await fetch('/api/payments/verify', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ orderId, razorpayOrderId, razorpayPaymentId, razorpaySignature }),
      })
      const data = await res.json().catch(() => ({}))
      if (!res.ok) return { ok: false, error: data.error || 'Payment verification failed.' }
      if (isSupabaseConfigured && supabase) await syncSupabaseData(user)
      return { ok: true, order: data.order }
    },
    [user, syncSupabaseData],
  )

  const failPayment = useCallback(
    async ({ orderId, reason }) => {
      try {
        await fetch('/api/payments/fail', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ orderId, reason }),
        })
      } catch {
        if (isSupabaseConfigured && supabase) {
          await supabase.from('orders').update({ payment_status: 'Failed' }).eq('id', orderId)
        }
      }
      if (isSupabaseConfigured && supabase) await syncSupabaseData(user)
    },
    [user, syncSupabaseData],
  )

  const updateOrderStatus = useCallback(
    async (orderId, status) => {
      setOrders((prev) => prev.map((o) => (o.id === orderId ? { ...o, status } : o)))
      if (isSupabaseConfigured && supabase) {
        const { data: sess } = await supabase.auth.getSession()
        const token = sess?.session?.access_token
        let updatedViaApi = false
        if (token) {
          try {
            const res = await fetch('/api/orders/status', {
              method: 'POST',
              headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
              body: JSON.stringify({ orderId, status }),
            })
            if (res.ok) updatedViaApi = true
          } catch {
            /* fallback to direct Supabase */
          }
        }
        if (!updatedViaApi) {
          await supabase.from('orders').update({ status }).eq('id', orderId)
        }
      }
    },
    [],
  )

  const addEnquiry = useCallback(async (data) => {
    const entry = {
      id: `ENQ-${Date.now().toString().slice(-5)}`,
      name: data.name || '',
      email: data.email || '',
      type: data.type || 'General',
      subject: data.subject || 'Website Enquiry',
      message: data.message || '',
      status: 'New',
      createdAt: new Date().toISOString(),
    }
    setEnquiries((prev) => [entry, ...prev])
    if (isSupabaseConfigured && supabase) {
      await supabase.from('enquiries').insert({
        id: entry.id,
        name: entry.name,
        email: entry.email,
        type: entry.type,
        subject: entry.subject,
        message: entry.message,
        status: entry.status,
      })
    }
    return entry
  }, [])

  const updateEnquiryStatus = useCallback(async (id, status) => {
    setEnquiries((prev) => prev.map((e) => (e.id === id ? { ...e, status } : e)))
    if (isSupabaseConfigured && supabase) {
      await supabase.from('enquiries').update({ status }).eq('id', id)
    }
  }, [])

  const updateInventoryItem = useCallback(async (id, patch) => {
    setInventory((prev) => prev.map((item) => (item.id === id ? { ...item, ...patch } : item)))
    if (isSupabaseConfigured && supabase) {
      await supabase.from('products').update(patch).eq('id', id)
    }
  }, [])

  const value = useMemo(
    () => ({
      user,
      users: safeUsers,
      orders,
      enquiries,
      inventory,
      login,
      loginWithGoogle,
      register,
      logout,
      updateProfile,
      updateCustomer,
      placeOrder,
      verifyPayment,
      failPayment,
      updateOrderStatus,
      addEnquiry,
      updateEnquiryStatus,
      updateInventoryItem,
      refreshData,
    }),
    [
      user,
      safeUsers,
      orders,
      enquiries,
      inventory,
      login,
      loginWithGoogle,
      register,
      logout,
      updateProfile,
      updateCustomer,
      placeOrder,
      verifyPayment,
      failPayment,
      updateOrderStatus,
      addEnquiry,
      updateEnquiryStatus,
      updateInventoryItem,
      refreshData,
    ],
  )

  return <AuthCtx.Provider value={value}>{children}</AuthCtx.Provider>
}
