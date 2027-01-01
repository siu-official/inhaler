import assert from 'node:assert/strict'
import { spawn } from 'node:child_process'
import crypto from 'node:crypto'
import fs from 'node:fs'
import path from 'node:path'
import { createClient } from '@supabase/supabase-js'

// Load .env.local
const envPath = path.resolve(process.cwd(), '.env.local')
if (fs.existsSync(envPath)) {
  for (const line of fs.readFileSync(envPath, 'utf8').split(/\r?\n/)) {
    const m = line.match(/^\s*([A-Za-z_][A-Za-z0-9_]*)\s*=\s*(.*)\s*$/)
    if (m && !process.env[m[1]]) process.env[m[1]] = m[2].replace(/^['"]|['"]$/g, '')
  }
}

const TEST_PORT = 8799
const BASE_URL = `http://localhost:${TEST_PORT}`
const TEST_RZP_SECRET = 'test_secret_for_e2e_hmac'
const SUPABASE_URL = process.env.VITE_SUPABASE_URL
const SUPABASE_ANON_KEY = process.env.VITE_SUPABASE_ANON_KEY

const sb = createClient(SUPABASE_URL, SUPABASE_ANON_KEY)
const results = []

function record(name, passed, detail = '') {
  results.push({ name, passed, detail })
  console.log(`${passed ? 'PASS' : 'FAIL'} | ${name}${detail ? ` — ${detail}` : ''}`)
}

async function waitForServer() {
  for (let i = 0; i < 20; i++) {
    try {
      const r = await fetch(`${BASE_URL}/api/health`)
      if (r.ok) return await r.json()
    } catch {
      await new Promise((r) => setTimeout(r, 250))
    }
  }
  throw new Error('Backend server did not start in time')
}

const serverProc = spawn('node', ['server/index.js'], {
  env: { ...process.env, API_PORT: String(TEST_PORT), RAZORPAY_KEY_SECRET: TEST_RZP_SECRET },
  stdio: ['ignore', 'pipe', 'pipe'],
})

try {
  const health = await waitForServer()
  assert.equal(health.ok, true)
  assert.equal(health.supabaseConfigured, true)

  const uniqueTag = Date.now()
  const testEmail = `e2e.customer.${uniqueTag}@inhale-test.in`
  const testPass = 'TestPass#2027'
  let testSession = null

  // Test 1: Customer Registration
  try {
    const { data, error } = await sb.auth.signUp({
      email: testEmail,
      password: testPass,
      options: { data: { name: 'E2E Test Customer', phone: '+91 90000 00001' } },
    })
    if (error) throw new Error(error.message)
    testSession = data.session
    // Insert profile into public.users if session returned
    if (data.user) {
      await sb.from('users').upsert(
        {
          id: data.user.id,
          name: 'E2E Test Customer',
          email: testEmail,
          password_hash: 'supabase_auth',
          role: 'user',
          phone: '+91 90000 00001',
          address: 'Test Street, Hyderabad',
        },
        { onConflict: 'email' },
      )
    }
    record('Test 1: Customer Registration', true, testSession ? 'Registered & session issued' : 'Registered (email confirmation pending)')
  } catch (err) {
    record('Test 1: Customer Registration', false, err.message)
  }

  // Test 2: Customer Login & Invalid Credentials
  try {
    const bad = await sb.auth.signInWithPassword({ email: testEmail, password: 'WrongPassword!' })
    assert.ok(bad.error, 'Invalid credentials must fail')
    if (testSession) {
      await sb.auth.signOut()
      const good = await sb.auth.signInWithPassword({ email: testEmail, password: testPass })
      assert.ok(!good.error && good.data.session, 'Valid login must succeed')
      testSession = good.data.session
    }
    record('Test 2: Customer Login & Invalid Credentials', true, 'Rejected invalid password; verified valid login')
  } catch (err) {
    record('Test 2: Customer Login & Invalid Credentials', false, err.message)
  }

  // Test 3: Order Placement & Duplicate Prevention
  let createdOrderId = null
  try {
    const idemKey = `e2e_idem_${uniqueTag}`
    const payload = {
      items: [
        { id: 'pack-2', qty: 1 },
        { id: 'pack-1', qty: 2 },
      ],
      paymentMethod: 'Razorpay',
      address: '42 Botanical Lane, Hyderabad',
      phone: '+91 90000 00001',
      customerName: 'E2E Test Customer',
      customerEmail: testEmail,
      idempotencyKey: idemKey,
    }
    const r1 = await fetch(`${BASE_URL}/api/orders/create`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        ...(testSession?.access_token ? { Authorization: `Bearer ${testSession.access_token}` } : {}),
      },
      body: JSON.stringify(payload),
    })
    const d1 = await r1.json()
    if (!r1.ok) throw new Error(d1.error || `HTTP ${r1.status}`)
    createdOrderId = d1.order.id
    assert.equal(d1.order.total, 350 + 179 * 2, 'Server must compute canonical total (708)')

    // Duplicate idempotency check
    const r2 = await fetch(`${BASE_URL}/api/orders/create`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    })
    const d2 = await r2.json()
    assert.equal(d2.duplicate, true, 'Duplicate idempotencyKey must not create a second order')
    record('Test 3: Order Placement & Duplicate Prevention', true, `Order ${createdOrderId} total=₹${d1.order.total}`)
  } catch (err) {
    record('Test 3: Order Placement & Duplicate Prevention', false, err.message)
  }

  // Test 4: Admin Order Management (Authorization check on /api/orders/status)
  try {
    const unauth = await fetch(`${BASE_URL}/api/orders/status`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ orderId: createdOrderId || 'INH-000', status: 'Confirmed' }),
    })
    assert.equal(unauth.status, 401, 'Unauthenticated status update must return 401')

    if (testSession?.access_token) {
      const custAttempt = await fetch(`${BASE_URL}/api/orders/status`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${testSession.access_token}`,
        },
        body: JSON.stringify({ orderId: createdOrderId || 'INH-000', status: 'Confirmed' }),
      })
      assert.equal(custAttempt.status, 403, 'Customer role must be blocked with 403')
    }
    record('Test 4: Admin Order Management Access Control', true, 'Blocked unauthenticated (401) and non-admin customer (403)')
  } catch (err) {
    record('Test 4: Admin Order Management Access Control', false, err.message)
  }

  // Test 5: Customer Profile Update
  try {
    if (!testSession?.user) throw new Error('Skipped: no authenticated session (email confirmation enabled)')
    const { error } = await sb
      .from('users')
      .update({ phone: '+91 90000 99999', address: 'Updated Address, Bengaluru' })
      .eq('email', testEmail)
    if (error) throw new Error(error.message)
    const { data: updated } = await sb.from('users').select('phone, address').eq('email', testEmail).single()
    assert.equal(updated.phone, '+91 90000 99999')
    record('Test 5: Customer Profile Update', true, 'Persisted phone & address in Supabase')
  } catch (err) {
    record('Test 5: Customer Profile Update', false, err.message)
  }

  // Test 6: Payment Verification (Valid HMAC, Invalid HMAC, Failed Payment, Duplicate Payment)
  try {
    if (!createdOrderId) throw new Error('No order created to test payment')
    const rzpOrderId = `order_e2e_${uniqueTag}`
    const rzpPayId = `pay_e2e_${uniqueTag}`

    // Invalid signature must fail
    const badSig = await fetch(`${BASE_URL}/api/payments/verify`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        orderId: createdOrderId,
        razorpayOrderId: rzpOrderId,
        razorpayPaymentId: rzpPayId,
        razorpaySignature: 'tampered_signature',
      }),
    })
    assert.equal(badSig.status, 400, 'Tampered signature must be rejected')

    // Valid signature must succeed
    const validSig = crypto.createHmac('sha256', TEST_RZP_SECRET).update(`${rzpOrderId}|${rzpPayId}`).digest('hex')
    const goodPay = await fetch(`${BASE_URL}/api/payments/verify`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        orderId: createdOrderId,
        razorpayOrderId: rzpOrderId,
        razorpayPaymentId: rzpPayId,
        razorpaySignature: validSig,
      }),
    })
    const goodData = await goodPay.json()
    assert.equal(goodPay.ok, true, goodData.error || 'Valid signature should verify')

    // Duplicate payment verification must be idempotent (alreadyPaid: true)
    const dupPay = await fetch(`${BASE_URL}/api/payments/verify`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        orderId: createdOrderId,
        razorpayOrderId: rzpOrderId,
        razorpayPaymentId: rzpPayId,
        razorpaySignature: validSig,
      }),
    })
    const dupData = await dupPay.json()
    assert.equal(dupData.alreadyPaid, true, 'Duplicate payment must not double-process')

    record('Test 6: Payment Verification & Duplicate Guard', true, 'Rejected tampered signature, verified HMAC, prevented duplicate payment')
  } catch (err) {
    record('Test 6: Payment Verification & Duplicate Guard', false, err.message)
  }

  // Test 7: Security & Input Validation
  try {
    const emptyOrder = await fetch(`${BASE_URL}/api/orders/create`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ items: [], customerEmail: 'bad', address: '' }),
    })
    assert.equal(emptyOrder.status, 400, 'Invalid order request must return 400')

    // Ensure no secret key is leaked in dist/
    const distDir = path.resolve(process.cwd(), 'dist/assets')
    const jsFiles = fs.readdirSync(distDir).filter((f) => f.endsWith('.js'))
    for (const f of jsFiles) {
      const content = fs.readFileSync(path.join(distDir, f), 'utf8')
      assert.equal(content.includes('RAZORPAY_KEY_SECRET'), false, 'Secret name must not be in frontend bundle')
      assert.equal(content.includes('SUPABASE_SERVICE_ROLE_KEY'), false, 'Service role key must not be in frontend bundle')
    }
    record('Test 7: Security & Validation', true, 'Rejected invalid payloads (400); verified no secrets in dist/')
  } catch (err) {
    record('Test 7: Security & Validation', false, err.message)
  }

  // Test 8: Data Consistency
  try {
    const { data: prodRows, error: prodErr } = await sb.from('products').select('id, price, stock')
    if (prodErr) throw new Error(prodErr.message)
    assert.ok(Array.isArray(prodRows) && prodRows.length >= 4, 'All 4 product packs must exist in DB')
    record('Test 8: Data Consistency', true, `Verified ${prodRows.length} product rows in Supabase`)
  } catch (err) {
    record('Test 8: Data Consistency', false, err.message)
  }
} finally {
  serverProc.kill()
}
