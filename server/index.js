import http from 'node:http'
import crypto from 'node:crypto'
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { createClient } from '@supabase/supabase-js'

// Load .env.local / .env if present
for (const file of ['.env.local', '.env']) {
  const full = path.resolve(process.cwd(), file)
  if (fs.existsSync(full)) {
    for (const line of fs.readFileSync(full, 'utf8').split(/\r?\n/)) {
      const m = line.match(/^\s*([A-Za-z_][A-Za-z0-9_]*)\s*=\s*(.*)\s*$/)
      if (m && !process.env[m[1]]) {
        process.env[m[1]] = m[2].replace(/^['"]|['"]$/g, '')
      }
    }
  }
}

const PORT = Number(process.env.API_PORT || 8787)
const SUPABASE_URL = process.env.VITE_SUPABASE_URL || process.env.SUPABASE_URL || ''
const SUPABASE_ANON_KEY = process.env.VITE_SUPABASE_ANON_KEY || process.env.SUPABASE_ANON_KEY || ''
const SUPABASE_SERVICE_KEY = process.env.SUPABASE_SERVICE_ROLE_KEY || ''
const RAZORPAY_KEY_ID = process.env.RAZORPAY_KEY_ID || ''
const RAZORPAY_KEY_SECRET = process.env.RAZORPAY_KEY_SECRET || ''

const VALID_STATUSES = ['Pending', 'Confirmed', 'Processing', 'Shipped', 'Delivered', 'Cancelled']
const PACK_CATALOG = {
  'pack-1': { name: 'INHALE Herbal Inhaler', variant: '1 jar', price: 179 },
  'pack-2': { name: 'INHALE Herbal Inhaler', variant: '2 jars', price: 350 },
  'pack-3': { name: 'INHALE Herbal Inhaler', variant: '3 jars', price: 500 },
  'pack-4': { name: 'INHALE Herbal Inhaler', variant: '4 jars', price: 600 },
}

const getDb = (authHeader = '') => {
  if (!SUPABASE_URL || (!SUPABASE_SERVICE_KEY && !SUPABASE_ANON_KEY)) return null
  const key = SUPABASE_SERVICE_KEY || SUPABASE_ANON_KEY
  const options = !SUPABASE_SERVICE_KEY && authHeader ? { global: { headers: { Authorization: authHeader } } } : {}
  return createClient(SUPABASE_URL, key, options)
}

const json = (res, status, data) => {
  res.writeHead(status, {
    'Content-Type': 'application/json',
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Headers': 'Content-Type, Authorization',
    'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
  })
  res.end(JSON.stringify(data))
}

const readBody = (req) =>
  new Promise((resolve, reject) => {
    let raw = ''
    req.on('data', (chunk) => {
      raw += chunk
      if (raw.length > 1_000_000) reject(new Error('Payload too large'))
    })
    req.on('end', () => {
      try {
        resolve(raw ? JSON.parse(raw) : {})
      } catch {
        reject(new Error('Invalid JSON'))
      }
    })
    req.on('error', reject)
  })

async function insertOrderResilient(db, fullRow) {
  const first = await db.from('orders').insert(fullRow).select().single()
  if (!first.error) return first
  if (first.error.code === 'PGRST204' || /column|schema cache/i.test(first.error.message || '')) {
    const coreRow = {
      id: fullRow.id,
      user_id: fullRow.user_id,
      customer_name: fullRow.customer_name,
      customer_email: fullRow.customer_email,
      phone: fullRow.phone,
      address: fullRow.address,
      total: fullRow.total,
      status: fullRow.status,
      payment_method: fullRow.payment_method,
    }
    return db.from('orders').insert(coreRow).select().single()
  }
  return first
}

export async function handleApiRequest(req, res) {
  if (req.method === 'OPTIONS') return json(res, 204, {})

  const url = new URL(req.url || '/', `http://localhost:${PORT}`)
  const authHeader = req.headers.authorization || ''
  const db = getDb(authHeader)

  try {
    if (req.method === 'GET' && url.pathname === '/api/health') {
      return json(res, 200, {
        ok: true,
        supabaseConfigured: Boolean(db),
        razorpayConfigured: Boolean(RAZORPAY_KEY_ID && RAZORPAY_KEY_SECRET),
      })
    }

    if (!db) {
      return json(res, 503, { error: 'Database is not configured on the server.' })
    }

    // POST /api/orders/create
    if (req.method === 'POST' && url.pathname === '/api/orders/create') {
      const body = await readBody(req)
      const { items, paymentMethod = 'Cash on Delivery', address, phone, customerName, customerEmail, idempotencyKey } = body

      if (!Array.isArray(items) || items.length === 0) {
        return json(res, 400, { error: 'Order must contain at least one item.' })
      }
      if (!customerEmail || !String(customerEmail).includes('@')) {
        return json(res, 400, { error: 'Valid customer email is required.' })
      }
      if (!address || !String(address).trim()) {
        return json(res, 400, { error: 'Delivery address is required.' })
      }

      if (idempotencyKey) {
        const { data: existing, error: idemErr } = await db
          .from('orders')
          .select('*')
          .eq('idempotency_key', idempotencyKey)
          .maybeSingle()
        if (!idemErr && existing) {
          return json(res, 200, { order: existing, duplicate: true })
        }
      }

      const canonicalItems = []
      let computedTotal = 0
      for (const item of items) {
        const pack = PACK_CATALOG[item.id]
        const qty = Number(item.qty)
        if (!pack || !Number.isInteger(qty) || qty < 1 || qty > 99) {
          return json(res, 400, { error: `Invalid item or quantity: ${item.id}` })
        }
        computedTotal += pack.price * qty
        canonicalItems.push({
          id: item.id,
          name: pack.name,
          variant: pack.variant,
          qty,
          price: pack.price,
        })
      }

      let userId = null
      if (authHeader.startsWith('Bearer ')) {
        const token = authHeader.slice(7)
        const { data: authData } = await db.auth.getUser(token)
        if (authData?.user?.id) userId = authData.user.id
      }

      let razorpayOrderId = null
      if (paymentMethod === 'Razorpay' && RAZORPAY_KEY_ID && RAZORPAY_KEY_SECRET) {
        const rzpRes = await fetch('https://api.razorpay.com/v1/orders', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Basic ${Buffer.from(`${RAZORPAY_KEY_ID}:${RAZORPAY_KEY_SECRET}`).toString('base64')}`,
          },
          body: JSON.stringify({
            amount: computedTotal * 100,
            currency: 'INR',
            receipt: idempotencyKey || `rcpt_${Date.now()}`,
          }),
        })
        if (!rzpRes.ok) {
          return json(res, 502, { error: 'Failed to initialize Razorpay order.' })
        }
        const rzpData = await rzpRes.json()
        razorpayOrderId = rzpData.id
      }

      const orderId = `INH-${Date.now().toString().slice(-6)}`
      const orderRow = {
        id: orderId,
        user_id: userId,
        customer_name: String(customerName || customerEmail.split('@')[0]).trim(),
        customer_email: String(customerEmail).trim().toLowerCase(),
        phone: String(phone || '').trim(),
        address: String(address).trim(),
        total: computedTotal,
        status: 'Pending',
        payment_method: paymentMethod,
        payment_status: 'Pending',
        razorpay_order_id: razorpayOrderId,
        idempotency_key: idempotencyKey || null,
      }

      const { data: insertedOrder, error: orderErr } = await insertOrderResilient(db, orderRow)
      if (orderErr) {
        return json(res, 400, { error: orderErr.message })
      }

      await db.from('order_items').insert(
        canonicalItems.map((i) => ({
          order_id: orderId,
          product_id: i.id,
          variant: i.variant,
          qty: i.qty,
          unit_price: i.price,
        })),
      )

      for (const item of canonicalItems) {
        const { data: prod } = await db.from('products').select('stock').eq('id', item.id).maybeSingle()
        if (prod) {
          await db.from('products').update({ stock: Math.max(0, (prod.stock || 0) - item.qty) }).eq('id', item.id)
        }
      }

      return json(res, 201, {
        order: { ...insertedOrder, items: canonicalItems },
        razorpayOrderId,
      })
    }

    // POST /api/payments/verify
    if (req.method === 'POST' && url.pathname === '/api/payments/verify') {
      const body = await readBody(req)
      const { orderId, razorpayOrderId, razorpayPaymentId, razorpaySignature } = body

      if (!orderId || !razorpayPaymentId) {
        return json(res, 400, { error: 'Missing orderId or razorpayPaymentId.' })
      }

      const { data: order, error: findErr } = await db.from('orders').select('*').eq('id', orderId).maybeSingle()
      if (findErr || !order) {
        return json(res, 404, { error: 'Order not found.' })
      }
      if (order.payment_status === 'Paid') {
        return json(res, 200, { ok: true, alreadyPaid: true, order })
      }

      if (!RAZORPAY_KEY_SECRET) {
        return json(res, 503, { error: 'Payment verification secret is not configured on the server.' })
      }

      const expected = crypto
        .createHmac('sha256', RAZORPAY_KEY_SECRET)
        .update(`${razorpayOrderId || order.razorpay_order_id}|${razorpayPaymentId}`)
        .digest('hex')

      if (expected !== razorpaySignature) {
        await db.from('orders').update({ payment_status: 'Failed' }).eq('id', orderId)
        return json(res, 400, { error: 'Invalid payment signature.' })
      }

      const { data: updated } = await db
        .from('orders')
        .update({
          payment_status: 'Paid',
          status: 'Confirmed',
          transaction_id: razorpayPaymentId,
          razorpay_payment_id: razorpayPaymentId,
        })
        .eq('id', orderId)
        .select()
        .single()

      await db.from('payment_transactions').insert({
        id: `TXN-${Date.now()}`,
        order_id: orderId,
        provider: 'Razorpay',
        transaction_id: razorpayPaymentId,
        razorpay_order_id: razorpayOrderId || order.razorpay_order_id,
        amount: order.total,
        currency: 'INR',
        status: 'Paid',
      })

      return json(res, 200, { ok: true, order: updated })
    }

    // POST /api/payments/fail
    if (req.method === 'POST' && url.pathname === '/api/payments/fail') {
      const body = await readBody(req)
      const { orderId, reason = 'Payment failed' } = body
      if (!orderId) return json(res, 400, { error: 'orderId is required.' })

      await db.from('orders').update({ payment_status: 'Failed' }).eq('id', orderId)
      await db.from('payment_transactions').insert({
        id: `TXN-${Date.now()}`,
        order_id: orderId,
        provider: 'Razorpay',
        amount: 0,
        currency: 'INR',
        status: 'Failed',
        error_reason: String(reason),
      })

      return json(res, 200, { ok: true })
    }

    // POST /api/orders/status (Admin only)
    if (req.method === 'POST' && url.pathname === '/api/orders/status') {
      if (!authHeader.startsWith('Bearer ')) {
        return json(res, 401, { error: 'Authentication required.' })
      }
      const token = authHeader.slice(7)
      const { data: authData, error: authErr } = await db.auth.getUser(token)
      if (authErr || !authData?.user) {
        return json(res, 401, { error: 'Invalid session token.' })
      }

      const email = (authData.user.email || '').toLowerCase()
      const { data: profile } = await db.from('users').select('role').eq('email', email).maybeSingle()
      const isAdmin = profile?.role === 'admin' || authData.user.app_metadata?.role === 'admin'
      if (!isAdmin) {
        return json(res, 403, { error: 'Administrator access required.' })
      }

      const body = await readBody(req)
      const { orderId, status } = body
      if (!orderId || !VALID_STATUSES.includes(status)) {
        return json(res, 400, { error: 'Valid orderId and status are required.' })
      }

      const { data: updated, error: updErr } = await db
        .from('orders')
        .update({ status })
        .eq('id', orderId)
        .select()
        .single()
      if (updErr) return json(res, 400, { error: updErr.message })

      return json(res, 200, { ok: true, order: updated })
    }

    return json(res, 404, { error: 'Not found' })
  } catch (err) {
    return json(res, 500, { error: err.message || 'Internal server error' })
  }
}

const isMain = process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)
if (isMain) {
  const server = http.createServer(handleApiRequest)
  server.listen(PORT, () => {
    console.log(`INHALE backend listening on http://localhost:${PORT}`)
  })
}
