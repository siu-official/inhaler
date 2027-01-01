-- INHALE Complete Database Schema & RLS Policies (Supabase / PostgreSQL)

-- 1. Users / Customers
CREATE TABLE IF NOT EXISTS public.users (
  id VARCHAR(64) PRIMARY KEY,
  name VARCHAR(120) NOT NULL,
  email VARCHAR(160) NOT NULL UNIQUE,
  password_hash VARCHAR(255) NOT NULL DEFAULT 'supabase_auth',
  role VARCHAR(20) NOT NULL DEFAULT 'user' CHECK (role IN ('user', 'admin')),
  phone VARCHAR(30) DEFAULT '',
  address TEXT DEFAULT '',
  joined_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
);

-- 2. Products / Packs Inventory
CREATE TABLE IF NOT EXISTS public.products (
  id VARCHAR(32) PRIMARY KEY,
  name VARCHAR(120) NOT NULL,
  variant VARCHAR(40) NOT NULL,
  jars INT NOT NULL,
  price INT NOT NULL,
  mrp INT NOT NULL,
  stock INT NOT NULL DEFAULT 0,
  active BOOLEAN NOT NULL DEFAULT TRUE,
  updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
);

-- 3. Orders
CREATE TABLE IF NOT EXISTS public.orders (
  id VARCHAR(32) PRIMARY KEY,
  user_id VARCHAR(64) REFERENCES public.users(id) ON DELETE SET NULL,
  customer_name VARCHAR(120) NOT NULL,
  customer_email VARCHAR(160) NOT NULL,
  phone VARCHAR(30) DEFAULT '',
  address TEXT NOT NULL,
  total INT NOT NULL,
  status VARCHAR(20) NOT NULL DEFAULT 'Pending' CHECK (status IN ('Pending', 'Confirmed', 'Processing', 'Shipped', 'Delivered', 'Cancelled')),
  payment_method VARCHAR(40) NOT NULL DEFAULT 'Cash on Delivery',
  payment_status VARCHAR(20) NOT NULL DEFAULT 'Pending' CHECK (payment_status IN ('Pending', 'Paid', 'Failed', 'Refunded')),
  transaction_id VARCHAR(120),
  razorpay_order_id VARCHAR(100),
  razorpay_payment_id VARCHAR(100),
  idempotency_key VARCHAR(120) UNIQUE,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
);

-- Ensure columns exist if tables were created earlier
ALTER TABLE public.orders ADD COLUMN IF NOT EXISTS payment_status VARCHAR(20) NOT NULL DEFAULT 'Pending';
ALTER TABLE public.orders ADD COLUMN IF NOT EXISTS transaction_id VARCHAR(120);
ALTER TABLE public.orders ADD COLUMN IF NOT EXISTS razorpay_order_id VARCHAR(100);
ALTER TABLE public.orders ADD COLUMN IF NOT EXISTS razorpay_payment_id VARCHAR(100);
ALTER TABLE public.orders ADD COLUMN IF NOT EXISTS idempotency_key VARCHAR(120);
CREATE UNIQUE INDEX IF NOT EXISTS orders_idempotency_key_idx ON public.orders (idempotency_key) WHERE idempotency_key IS NOT NULL;

-- 4. Order Items
CREATE TABLE IF NOT EXISTS public.order_items (
  id SERIAL PRIMARY KEY,
  order_id VARCHAR(32) NOT NULL REFERENCES public.orders(id) ON DELETE CASCADE,
  product_id VARCHAR(32) NOT NULL REFERENCES public.products(id),
  variant VARCHAR(40) NOT NULL,
  qty INT NOT NULL CHECK (qty > 0),
  unit_price INT NOT NULL
);

-- 5. Payment Transactions
CREATE TABLE IF NOT EXISTS public.payment_transactions (
  id VARCHAR(64) PRIMARY KEY,
  order_id VARCHAR(32) NOT NULL REFERENCES public.orders(id) ON DELETE CASCADE,
  provider VARCHAR(40) NOT NULL,
  transaction_id VARCHAR(120) UNIQUE,
  razorpay_order_id VARCHAR(100),
  amount INT NOT NULL,
  currency VARCHAR(10) NOT NULL DEFAULT 'INR',
  status VARCHAR(20) NOT NULL CHECK (status IN ('Pending', 'Paid', 'Failed')),
  error_reason TEXT,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
);

-- 6. Enquiries
CREATE TABLE IF NOT EXISTS public.enquiries (
  id VARCHAR(32) PRIMARY KEY,
  name VARCHAR(120) NOT NULL,
  email VARCHAR(160),
  type VARCHAR(80) NOT NULL DEFAULT 'General',
  subject VARCHAR(200) NOT NULL,
  message TEXT NOT NULL,
  status VARCHAR(20) NOT NULL DEFAULT 'New' CHECK (status IN ('New', 'In Review', 'Resolved')),
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
);

-- Seed original INHALE product packs if missing
INSERT INTO public.products (id, name, variant, jars, price, mrp, stock, active)
VALUES
  ('pack-1', 'INHALE Herbal Inhaler', '1 jar',  1, 179, 179, 0, TRUE),
  ('pack-2', 'INHALE Herbal Inhaler', '2 jars', 2, 350, 358, 0, TRUE),
  ('pack-3', 'INHALE Herbal Inhaler', '3 jars', 3, 500, 537, 0, TRUE),
  ('pack-4', 'INHALE Herbal Inhaler', '4 jars', 4, 600, 716, 0, TRUE)
ON CONFLICT (id) DO NOTHING;

-- Grants for Supabase API roles (RLS policies below control row-level access)
GRANT USAGE ON SCHEMA public TO anon, authenticated;
GRANT SELECT, INSERT, UPDATE ON public.products TO anon, authenticated;
GRANT SELECT, INSERT, UPDATE ON public.orders TO anon, authenticated;
GRANT SELECT, INSERT ON public.order_items TO anon, authenticated;
GRANT USAGE, SELECT ON SEQUENCE public.order_items_id_seq TO anon, authenticated;
GRANT SELECT, INSERT, UPDATE ON public.users TO authenticated;
GRANT SELECT, INSERT, UPDATE ON public.enquiries TO anon, authenticated;
GRANT SELECT, INSERT ON public.payment_transactions TO anon, authenticated;

-- Row Level Security Policies
ALTER TABLE public.users ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.products ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.orders ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.order_items ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.enquiries ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.payment_transactions ENABLE ROW LEVEL SECURITY;

-- Users policies
DROP POLICY IF EXISTS "Users read own or admin all" ON public.users;
CREATE POLICY "Users read own or admin all" ON public.users
FOR SELECT TO authenticated
USING (
  lower(email) = lower(auth.jwt() ->> 'email')
  OR (auth.jwt() -> 'app_metadata' ->> 'role') = 'admin'
);

DROP POLICY IF EXISTS "Users insert own profile" ON public.users;
CREATE POLICY "Users insert own profile" ON public.users
FOR INSERT TO authenticated
WITH CHECK (lower(email) = lower(auth.jwt() ->> 'email'));

DROP POLICY IF EXISTS "Users update own or admin all" ON public.users;
CREATE POLICY "Users update own or admin all" ON public.users
FOR UPDATE TO authenticated
USING (
  lower(email) = lower(auth.jwt() ->> 'email')
  OR (auth.jwt() -> 'app_metadata' ->> 'role') = 'admin'
);

-- Products policies
DROP POLICY IF EXISTS "Public read products" ON public.products;
CREATE POLICY "Public read products" ON public.products
FOR SELECT TO anon, authenticated USING (true);

DROP POLICY IF EXISTS "Admin update products" ON public.products;
CREATE POLICY "Admin update products" ON public.products
FOR UPDATE TO authenticated
USING ((auth.jwt() -> 'app_metadata' ->> 'role') = 'admin');

-- Orders policies
DROP POLICY IF EXISTS "Allow insert orders" ON public.orders;
CREATE POLICY "Allow insert orders" ON public.orders
FOR INSERT TO anon, authenticated WITH CHECK (true);

DROP POLICY IF EXISTS "Read own or admin orders" ON public.orders;
CREATE POLICY "Read own or admin orders" ON public.orders
FOR SELECT TO authenticated
USING (
  lower(customer_email) = lower(auth.jwt() ->> 'email')
  OR (auth.jwt() -> 'app_metadata' ->> 'role') = 'admin'
);

DROP POLICY IF EXISTS "Admin update orders" ON public.orders;
CREATE POLICY "Admin update orders" ON public.orders
FOR UPDATE TO authenticated
USING ((auth.jwt() -> 'app_metadata' ->> 'role') = 'admin');

-- Order items policies
DROP POLICY IF EXISTS "Allow insert order_items" ON public.order_items;
CREATE POLICY "Allow insert order_items" ON public.order_items
FOR INSERT TO anon, authenticated WITH CHECK (true);

DROP POLICY IF EXISTS "Read own or admin order_items" ON public.order_items;
CREATE POLICY "Read own or admin order_items" ON public.order_items
FOR SELECT TO authenticated
USING (
  EXISTS (
    SELECT 1 FROM public.orders o
    WHERE o.id = order_id
      AND (lower(o.customer_email) = lower(auth.jwt() ->> 'email')
        OR (auth.jwt() -> 'app_metadata' ->> 'role') = 'admin')
  )
);

-- Enquiries policies
DROP POLICY IF EXISTS "Allow insert enquiries" ON public.enquiries;
CREATE POLICY "Allow insert enquiries" ON public.enquiries
FOR INSERT TO anon, authenticated WITH CHECK (true);

DROP POLICY IF EXISTS "Admin read and update enquiries" ON public.enquiries;
CREATE POLICY "Admin read and update enquiries" ON public.enquiries
FOR ALL TO authenticated
USING ((auth.jwt() -> 'app_metadata' ->> 'role') = 'admin');

-- Payment transactions policies
DROP POLICY IF EXISTS "Read own or admin transactions" ON public.payment_transactions;
CREATE POLICY "Read own or admin transactions" ON public.payment_transactions
FOR SELECT TO authenticated
USING (
  EXISTS (
    SELECT 1 FROM public.orders o
    WHERE o.id = order_id
      AND (lower(o.customer_email) = lower(auth.jwt() ->> 'email')
        OR (auth.jwt() -> 'app_metadata' ->> 'role') = 'admin')
  )
);
