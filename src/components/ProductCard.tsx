import Link from "next/link";
import { ShieldCheck } from "lucide-react";
import { formatINR } from "@/lib/format";
import { calculatePriceBreakup } from "@/lib/pricing";
import type { MetalRate, Product } from "@/types/jewellery";

export function ProductCard({
  product,
  rates,
}: {
  product: Product;
  rates: MetalRate[];
}) {
  const defaultVariant = product.variants[0] ?? null;
  const breakup = calculatePriceBreakup(product, rates, defaultVariant);
  const imageUrl = product.media[0]?.url ?? "/images/jewel-necklace.jpg";
  const inStock = product.variants.some((v) => v.stock_quantity > 0);

  return (
    <Link
      href={`/products/${product.slug}`}
      className="group flex flex-col border border-[#E6DFD3] bg-white transition hover:border-[#B8860B]/60 hover:shadow-lg"
    >
      <div className="relative aspect-square overflow-hidden bg-[#F7F4EE]">
        <img
          src={imageUrl}
          alt={product.title}
          className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
        />
        <div className="absolute left-3 top-3 flex flex-wrap gap-1.5">
          {product.certificate_lab && (
            <span className="inline-flex items-center gap-1 bg-[#064E3B] px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-white">
              <ShieldCheck className="h-3 w-3" />
              {product.certificate_lab}
            </span>
          )}
          <span className="bg-[#FAF8F5]/90 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-[#1C1917]">
            {product.purity}
          </span>
        </div>
        <span
          className={`absolute bottom-3 left-3 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider ${
            inStock && !product.is_made_to_order
              ? "bg-white/95 text-[#064E3B]"
              : "bg-[#1C1917]/85 text-[#FAF8F5]"
          }`}
        >
          {inStock && !product.is_made_to_order
            ? "Ready to Ship"
            : `Made to Order (${product.lead_time_days}d)`}
        </span>
      </div>

      <div className="flex flex-1 flex-col justify-between p-4">
        <div>
          <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#B8860B]">
            {product.category_name ?? product.metal_type} • {product.net_weight_grams}g
          </p>
          <h3 className="mt-1 font-serif text-lg font-semibold leading-snug text-[#1C1917] group-hover:text-[#B8860B]">
            {product.title}
          </h3>
        </div>

        <div className="mt-3 flex items-baseline justify-between border-t border-[#F3EFE8] pt-3">
          <div>
            <p className="text-base font-semibold text-[#1C1917]">
              {formatINR(breakup.totalPrice)}
            </p>
            <p className="text-[10px] text-[#1C1917]/55">Incl. 3% GST</p>
          </div>
          <span className="text-[11px] font-semibold uppercase tracking-wider text-[#B8860B]">
            View Piece →
          </span>
        </div>
      </div>
    </Link>
  );
}
