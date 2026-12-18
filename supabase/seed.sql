-- Gunvantlal & Sons — Initial Seed Data
-- Run after schema.sql in Supabase SQL Editor.

INSERT INTO public.metal_rates (metal_key, rate_per_gram, auto_recalculate)
VALUES
  ('gold_24k', 7850.00, TRUE),
  ('gold_22k', 7200.00, TRUE),
  ('gold_18k', 5890.00, TRUE),
  ('platinum_950', 3450.00, TRUE),
  ('silver_999', 96.00, TRUE)
ON CONFLICT (metal_key) DO UPDATE
SET rate_per_gram = EXCLUDED.rate_per_gram, updated_at = NOW();

INSERT INTO public.categories (id, name, slug, description, banner_url, display_order)
VALUES
  ('11111111-1111-4111-8111-111111111101', '22K Heritage Gold', 'gold', 'BIS 916 HUID hallmarked heirloom necklaces, kadas, and traditional Gujarati goldsmithing.', '/images/cat-gold.svg', 1),
  ('11111111-1111-4111-8111-111111111102', 'IGI & GIA Diamonds', 'diamond', 'Hand-selected Surat-cut VVS-EF natural diamonds set in 18K gold and 950 platinum.', '/images/cat-diamond.svg', 2),
  ('11111111-1111-4111-8111-111111111103', 'Royal Bridal Trousseau', 'bridal', 'Jadau, Polki, and bespoke bridal sets crafted for generational celebrations.', '/images/cat-bridal.svg', 3),
  ('11111111-1111-4111-8111-111111111104', 'Daily Wear Minimal', 'daily-wear', 'Lightweight 18K & 22K chains, solitaire studs, and contemporary office-ready silhouettes.', '/images/cat-daily.svg', 4),
  ('11111111-1111-4111-8111-111111111105', '925 Silver & Gifting', 'silver-gifting', 'Hallmarked 925 sterling silverware, Laxmi-Ganesh coins, and auspicious gifting.', '/images/cat-silver.svg', 5)
ON CONFLICT (slug) DO NOTHING;
