export type MetalType = "Gold" | "Rose Gold" | "White Gold" | "Platinum" | "Silver";
export type Purity = "24K" | "22K" | "18K" | "14K" | "950 Platinum" | "925 Silver";
export type Occasion = "Bridal" | "Festive" | "Daily Wear" | "Gifting";
export type MetalKey = "gold_24k" | "gold_22k" | "gold_18k" | "platinum_950" | "silver_999";
export type CertificateLab = "BIS" | "IGI" | "GIA" | "SGL";

export interface Category {
  id: string;
  name: string;
  slug: string;
  description: string;
  banner_url: string;
  display_order: number;
}

export interface ProductVariant {
  id: string;
  product_id: string;
  sku: string;
  size: string;
  metal_color: "Yellow" | "Rose" | "White" | "Silver";
  price_override: number | null;
  stock_quantity: number;
}

export interface ProductMedia {
  id: string;
  product_id: string;
  url: string;
  media_type: "image" | "video";
  sort_order: number;
}

export interface Product {
  id: string;
  category_id: string;
  category_slug?: string;
  category_name?: string;
  title: string;
  slug: string;
  description: string;
  metal_type: MetalType;
  purity: Purity;
  occasion: Occasion;
  net_weight_grams: number;
  gross_weight_grams: number;
  diamond_carat: number;
  stone_charges: number;
  making_charge_type: "flat" | "percentage";
  making_charge_value: number;
  huid_code: string | null;
  certificate_lab: CertificateLab | null;
  certificate_url?: string | null;
  is_made_to_order: boolean;
  lead_time_days: number;
  is_featured: boolean;
  is_active: boolean;
  created_at?: string;
  variants: ProductVariant[];
  media: ProductMedia[];
}

export interface MetalRate {
  id?: string;
  metal_key: MetalKey;
  rate_per_gram: number;
  auto_recalculate?: boolean;
  updated_at?: string;
}

export interface PriceBreakup {
  metalRatePerGram: number;
  metalValue: number;
  stoneCharges: number;
  makingCharges: number;
  subtotal: number;
  gstRate: number;
  gstAmount: number;
  totalPrice: number;
}

export interface CartItem {
  productId: string;
  variantId: string;
  slug: string;
  title: string;
  sku: string;
  size: string;
  metalColor: string;
  purity: Purity;
  netWeightGrams: number;
  huidCode: string | null;
  certificateLab: CertificateLab | null;
  imageUrl: string;
  isMadeToOrder: boolean;
  leadTimeDays: number;
  quantity: number;
  unitPrice: number;
  breakup: PriceBreakup;
}

export interface OrderRecord {
  id: string;
  order_number: string;
  customer_name: string;
  customer_email: string;
  customer_phone: string;
  billing_gstin?: string | null;
  pan_number?: string | null;
  shipping_address_json: {
    line1: string;
    line2?: string;
    city: string;
    state: string;
    pincode: string;
  };
  subtotal: number;
  gst_amount: number;
  total_amount: number;
  razorpay_order_id?: string | null;
  razorpay_payment_id?: string | null;
  payment_status: "pending" | "paid" | "failed";
  fulfillment_status: "confirmed" | "hallmarking" | "dispatched" | "delivered";
  tracking_number?: string | null;
  courier_partner?: string | null;
  certificate_pdf_url?: string | null;
  created_at: string;
}
