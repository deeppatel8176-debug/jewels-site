-- Gunvantlal & Sons — Luxury Jewellery Storefront PostgreSQL Schema & RLS
-- Run this in Supabase SQL Editor.

CREATE EXTENSION IF NOT EXISTS "pgcrypto";

-- 0. User Profiles (for role-based admin access)
CREATE TABLE IF NOT EXISTS public.profiles (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  full_name TEXT,
  phone TEXT,
  role TEXT NOT NULL DEFAULT 'customer' CHECK (role IN ('customer', 'admin')),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE OR REPLACE FUNCTION public.is_admin()
RETURNS BOOLEAN
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT EXISTS (
    SELECT 1 FROM public.profiles
    WHERE id = auth.uid() AND role = 'admin'
  );
$$;

-- Auto-create profile on user signup
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
  INSERT INTO public.profiles (id, full_name, role)
  VALUES (NEW.id, COALESCE(NEW.raw_user_meta_data->>'full_name', ''), 'customer')
  ON CONFLICT (id) DO NOTHING;
  RETURN NEW;
END;
$$;

DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;
CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();

-- 1. Categories
CREATE TABLE IF NOT EXISTS public.categories (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  slug TEXT NOT NULL UNIQUE,
  description TEXT,
  banner_url TEXT,
  display_order INTEGER NOT NULL DEFAULT 0
);

-- 2. Products
CREATE TABLE IF NOT EXISTS public.products (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  category_id UUID NOT NULL REFERENCES public.categories(id) ON DELETE RESTRICT,
  title TEXT NOT NULL,
  slug TEXT NOT NULL UNIQUE,
  description TEXT NOT NULL,
  metal_type TEXT NOT NULL CHECK (metal_type IN ('Gold', 'Rose Gold', 'White Gold', 'Platinum', 'Silver')),
  purity TEXT NOT NULL CHECK (purity IN ('24K', '22K', '18K', '14K', '950 Platinum', '925 Silver')),
  occasion TEXT NOT NULL DEFAULT 'Festive' CHECK (occasion IN ('Bridal', 'Festive', 'Daily Wear', 'Gifting')),
  net_weight_grams NUMERIC(10, 3) NOT NULL CHECK (net_weight_grams >= 0),
  gross_weight_grams NUMERIC(10, 3) NOT NULL CHECK (gross_weight_grams >= 0),
  diamond_carat NUMERIC(8, 3) NOT NULL DEFAULT 0 CHECK (diamond_carat >= 0),
  stone_charges NUMERIC(12, 2) NOT NULL DEFAULT 0 CHECK (stone_charges >= 0),
  making_charge_type TEXT NOT NULL CHECK (making_charge_type IN ('flat', 'percentage')),
  making_charge_value NUMERIC(12, 2) NOT NULL CHECK (making_charge_value >= 0),
  huid_code TEXT,
  certificate_lab TEXT CHECK (certificate_lab IN ('BIS', 'IGI', 'GIA', 'SGL')),
  certificate_url TEXT,
  is_made_to_order BOOLEAN NOT NULL DEFAULT FALSE,
  lead_time_days INTEGER NOT NULL DEFAULT 14,
  is_featured BOOLEAN NOT NULL DEFAULT FALSE,
  is_active BOOLEAN NOT NULL DEFAULT TRUE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 3. Product Variants
CREATE TABLE IF NOT EXISTS public.product_variants (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  product_id UUID NOT NULL REFERENCES public.products(id) ON DELETE CASCADE,
  sku TEXT NOT NULL UNIQUE,
  size TEXT NOT NULL DEFAULT 'Standard',
  metal_color TEXT NOT NULL DEFAULT 'Yellow' CHECK (metal_color IN ('Yellow', 'Rose', 'White', 'Silver')),
  price_override NUMERIC(12, 2),
  stock_quantity INTEGER NOT NULL DEFAULT 0 CHECK (stock_quantity >= 0)
);

-- 4. Product Media
CREATE TABLE IF NOT EXISTS public.product_media (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  product_id UUID NOT NULL REFERENCES public.products(id) ON DELETE CASCADE,
  url TEXT NOT NULL,
  media_type TEXT NOT NULL DEFAULT 'image' CHECK (media_type IN ('image', 'video')),
  sort_order INTEGER NOT NULL DEFAULT 0
);

-- 5. Metal Rates
CREATE TABLE IF NOT EXISTS public.metal_rates (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  metal_key TEXT NOT NULL UNIQUE CHECK (metal_key IN ('gold_24k', 'gold_22k', 'gold_18k', 'platinum_950', 'silver_999')),
  rate_per_gram NUMERIC(12, 2) NOT NULL CHECK (rate_per_gram > 0),
  auto_recalculate BOOLEAN NOT NULL DEFAULT TRUE,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 6. Orders
CREATE TABLE IF NOT EXISTS public.orders (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  order_number TEXT NOT NULL UNIQUE,
  user_id UUID REFERENCES auth.users(id) ON DELETE SET NULL,
  customer_name TEXT NOT NULL,
  customer_email TEXT NOT NULL,
  customer_phone TEXT NOT NULL,
  billing_gstin TEXT,
  pan_number TEXT, -- Masked/encrypted at rest when > ₹2,00,000
  shipping_address_json JSONB NOT NULL,
  subtotal NUMERIC(12, 2) NOT NULL CHECK (subtotal >= 0),
  gst_amount NUMERIC(12, 2) NOT NULL CHECK (gst_amount >= 0),
  total_amount NUMERIC(12, 2) NOT NULL CHECK (total_amount >= 0),
  razorpay_order_id TEXT UNIQUE,
  razorpay_payment_id TEXT,
  payment_status TEXT NOT NULL DEFAULT 'pending' CHECK (payment_status IN ('pending', 'paid', 'failed')),
  fulfillment_status TEXT NOT NULL DEFAULT 'confirmed' CHECK (fulfillment_status IN ('confirmed', 'hallmarking', 'dispatched', 'delivered')),
  tracking_number TEXT,
  courier_partner TEXT,
  certificate_pdf_url TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 7. Order Items
CREATE TABLE IF NOT EXISTS public.order_items (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  order_id UUID NOT NULL REFERENCES public.orders(id) ON DELETE CASCADE,
  product_id UUID NOT NULL REFERENCES public.products(id) ON DELETE RESTRICT,
  variant_id UUID NOT NULL REFERENCES public.product_variants(id) ON DELETE RESTRICT,
  quantity INTEGER NOT NULL CHECK (quantity > 0),
  unit_price NUMERIC(12, 2) NOT NULL CHECK (unit_price >= 0),
  price_breakup_snapshot_json JSONB NOT NULL
);

-- Indexes for performance
CREATE INDEX IF NOT EXISTS idx_products_category ON public.products(category_id);
CREATE INDEX IF NOT EXISTS idx_products_slug ON public.products(slug);
CREATE INDEX IF NOT EXISTS idx_variants_product ON public.product_variants(product_id);
CREATE INDEX IF NOT EXISTS idx_media_product ON public.product_media(product_id);
CREATE INDEX IF NOT EXISTS idx_orders_user ON public.orders(user_id);
CREATE INDEX IF NOT EXISTS idx_orders_razorpay ON public.orders(razorpay_order_id);
CREATE INDEX IF NOT EXISTS idx_order_items_order ON public.order_items(order_id);

-- Atomic stock decrement function for Razorpay webhook
CREATE OR REPLACE FUNCTION public.decrement_variant_stock(p_variant_id UUID, p_qty INTEGER)
RETURNS BOOLEAN
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  v_updated INTEGER;
BEGIN
  UPDATE public.product_variants
  SET stock_quantity = GREATEST(0, stock_quantity - p_qty)
  WHERE id = p_variant_id AND stock_quantity >= p_qty;

  GET DIAGNOSTICS v_updated = ROW_COUNT;
  RETURN v_updated > 0;
END;
$$;

-- ============================================================================
-- ROW LEVEL SECURITY (RLS) POLICIES
-- ============================================================================

ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.categories ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.products ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.product_variants ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.product_media ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.metal_rates ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.orders ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.order_items ENABLE ROW LEVEL SECURITY;

-- Profiles: users read/update own profile; admins read all
CREATE POLICY "Users can view own profile" ON public.profiles
  FOR SELECT USING (auth.uid() = id OR public.is_admin());

CREATE POLICY "Users can update own profile" ON public.profiles
  FOR UPDATE USING (auth.uid() = id) WITH CHECK (auth.uid() = id);

-- Public Read Access on Catalog & Metal Rates
CREATE POLICY "Public read categories" ON public.categories
  FOR SELECT USING (TRUE);

CREATE POLICY "Public read active products" ON public.products
  FOR SELECT USING (is_active = TRUE OR public.is_admin());

CREATE POLICY "Public read product variants" ON public.product_variants
  FOR SELECT USING (
    EXISTS (
      SELECT 1 FROM public.products p
      WHERE p.id = product_id AND (p.is_active = TRUE OR public.is_admin())
    )
  );

CREATE POLICY "Public read product media" ON public.product_media
  FOR SELECT USING (
    EXISTS (
      SELECT 1 FROM public.products p
      WHERE p.id = product_id AND (p.is_active = TRUE OR public.is_admin())
    )
  );

CREATE POLICY "Public read metal rates" ON public.metal_rates
  FOR SELECT USING (TRUE);

-- Admin Write Access on Catalog & Metal Rates
CREATE POLICY "Admin insert categories" ON public.categories FOR INSERT WITH CHECK (public.is_admin());
CREATE POLICY "Admin update categories" ON public.categories FOR UPDATE USING (public.is_admin());
CREATE POLICY "Admin delete categories" ON public.categories FOR DELETE USING (public.is_admin());

CREATE POLICY "Admin insert products" ON public.products FOR INSERT WITH CHECK (public.is_admin());
CREATE POLICY "Admin update products" ON public.products FOR UPDATE USING (public.is_admin());
CREATE POLICY "Admin delete products" ON public.products FOR DELETE USING (public.is_admin());

CREATE POLICY "Admin insert variants" ON public.product_variants FOR INSERT WITH CHECK (public.is_admin());
CREATE POLICY "Admin update variants" ON public.product_variants FOR UPDATE USING (public.is_admin());
CREATE POLICY "Admin delete variants" ON public.product_variants FOR DELETE USING (public.is_admin());

CREATE POLICY "Admin insert media" ON public.product_media FOR INSERT WITH CHECK (public.is_admin());
CREATE POLICY "Admin update media" ON public.product_media FOR UPDATE USING (public.is_admin());
CREATE POLICY "Admin delete media" ON public.product_media FOR DELETE USING (public.is_admin());

CREATE POLICY "Admin insert metal rates" ON public.metal_rates FOR INSERT WITH CHECK (public.is_admin());
CREATE POLICY "Admin update metal rates" ON public.metal_rates FOR UPDATE USING (public.is_admin());
CREATE POLICY "Admin delete metal rates" ON public.metal_rates FOR DELETE USING (public.is_admin());

-- Orders: Authenticated customers read own orders; Admins read/update all
CREATE POLICY "Customers read own orders" ON public.orders
  FOR SELECT USING (auth.uid() = user_id OR public.is_admin());

CREATE POLICY "Admin update orders" ON public.orders
  FOR UPDATE USING (public.is_admin());

-- Order Items: Authenticated customers read own order items; Admins read all
CREATE POLICY "Customers read own order items" ON public.order_items
  FOR SELECT USING (
    EXISTS (
      SELECT 1 FROM public.orders o
      WHERE o.id = order_id AND (o.user_id = auth.uid() OR public.is_admin())
    )
  );
