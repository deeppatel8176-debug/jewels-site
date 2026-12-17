import type { MetalKey, MetalRate, PriceBreakup, Product, ProductVariant } from "@/types/jewellery";

export const GST_RATE = 0.03; // 3% GST on gold/diamond jewellery in India
export const PAN_MANDATORY_THRESHOLD = 200000; // ₹2,00,000

export function getMetalKeyForProduct(product: Pick<Product, "metal_type" | "purity">): MetalKey {
  if (product.metal_type === "Platinum" || product.purity === "950 Platinum") {
    return "platinum_950";
  }
  if (product.metal_type === "Silver" || product.purity === "925 Silver") {
    return "silver_999";
  }
  if (product.purity === "24K") return "gold_24k";
  if (product.purity === "22K") return "gold_22k";
  return "gold_18k"; // 18K & 14K base reference
}

export function getRateForProduct(
  product: Pick<Product, "metal_type" | "purity">,
  rates: MetalRate[]
): number {
  const key = getMetalKeyForProduct(product);
  const found = rates.find((r) => r.metal_key === key);
  if (found) {
    // 14K is ~58.5% of 24K if 18K rate is used as fallback
    if (product.purity === "14K") {
      return Math.round(found.rate_per_gram * (14 / 18));
    }
    if (product.purity === "925 Silver") {
      return Math.round(found.rate_per_gram * 0.925 * 100) / 100;
    }
    return Number(found.rate_per_gram);
  }

  const defaults: Record<MetalKey, number> = {
    gold_24k: 7850,
    gold_22k: 7200,
    gold_18k: 5890,
    platinum_950: 3450,
    silver_999: 96,
  };
  return defaults[key];
}

/**
 * Transparent Price Breakup Calculation:
 * (Net Weight × Live Metal Rate) + Stone/Diamond Charges + Making Charges + 3% GST
 */
export function calculatePriceBreakup(
  product: Pick<
    Product,
    | "metal_type"
    | "purity"
    | "net_weight_grams"
    | "stone_charges"
    | "making_charge_type"
    | "making_charge_value"
  >,
  rates: MetalRate[],
  variant?: Pick<ProductVariant, "price_override"> | null
): PriceBreakup {
  const metalRatePerGram = getRateForProduct(product, rates);
  const metalValue = Math.round(product.net_weight_grams * metalRatePerGram);
  const stoneCharges = Math.round(product.stone_charges || 0);

  const makingCharges =
    product.making_charge_type === "percentage"
      ? Math.round(metalValue * (product.making_charge_value / 100))
      : Math.round(product.making_charge_value);

  const computedSubtotal = metalValue + stoneCharges + makingCharges;

  if (variant?.price_override && variant.price_override > 0) {
    const totalPrice = Math.round(variant.price_override);
    const subtotal = Math.round(totalPrice / (1 + GST_RATE));
    const gstAmount = totalPrice - subtotal;
    return {
      metalRatePerGram,
      metalValue,
      stoneCharges,
      makingCharges,
      subtotal,
      gstRate: GST_RATE,
      gstAmount,
      totalPrice,
    };
  }

  const gstAmount = Math.round(computedSubtotal * GST_RATE);
  const totalPrice = computedSubtotal + gstAmount;

  return {
    metalRatePerGram,
    metalValue,
    stoneCharges,
    makingCharges,
    subtotal: computedSubtotal,
    gstRate: GST_RATE,
    gstAmount,
    totalPrice,
  };
}
