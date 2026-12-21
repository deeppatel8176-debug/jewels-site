import Link from "next/link";
import { ArrowUpRight, ShieldCheck } from "lucide-react";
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
      className="group flex flex-col overflow-hidden rounded-2xl border border-[#E8E1D5]/90 bg-white shadow-luxury transition-all duration-300 hover:-translate-y-1 hover:border-[#B8860B]/50 hover:shadow-luxury-hover"
    >
      <div className="relative aspect-square overflow-hidden bg-[#F5F1E8]">
        <img
          src={imageUrl}
          alt={product.title}
          className="h-full w-full object-cover transition duration-700 ease-out group-hover:scale-105"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/25 via-transparent to-transparent opacity-60 transition-opacity group-hover:opacity-80" />

        <div className="absolute left-3 top-3 flex flex-wrap gap-1.5">
          {product.certificate_lab && (
            <span className="inline-flex items-center gap-1 rounded-full bg-[#064E3B]/95 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-white backdrop-blur-xs">
              <ShieldCheck className="h-3 w-3" />
              {product.certificate_lab}
            </span>
          )}
          <span className="rounded-full bg-[#FAF8F5]/90 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-[#1C1917] backdrop-blur-xs">
            {product.purity}
          </span>
        </div>

        <span
          className={`absolute bottom-3 left-3 rounded-full px-3 py-1 text-[10px] font-semibold uppercase tracking-wider backdrop-blur-md ${
            inStock && !product.is_made_to_order
              ? "bg-white/95 text-[#064E3B]"
              : "bg-[#1C1917]/85 text-[#FAF8F5]"
          }`}
        >
          {inStock && !product.is_made_to_order
            ? "Ready to Ship"
            : `Made to Order • ${product.lead_time_days}d`}
        </span>
      </div>

      <div className="flex flex-1 flex-col justify-between p-5">
        <div>
          <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#B8860B]">
            {product.category_name ?? product.metal_type} • {product.net_weight_grams}g
          </p>
          <h3 className="mt-1.5 font-serif text-xl font-semibold leading-snug text-[#1C1917] transition-colors group-hover:text-[#B8860B]">
            {product.title}
          </h3>
        </div>

        <div className="mt-4 flex items-center justify-between border-t border-[#F3EFE8] pt-3.5">
          <div>
            <p className="text-base font-bold tracking-tight text-[#1C1917] tabular-nums">
              {formatINR(breakup.totalPrice)}
            </p>
            <p className="text-[10px] text-[#1C1917]/55">Incl. 3% GST</p>
          </div>
          <span className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[#E8E1D5] text-[#1C1917] transition-all group-hover:border-[#B8860B] group-hover:bg-[#B8860B] group-hover:text-white">
            <ArrowUpRight className="h-4 w-4" />
          </span>
        </div>
      </div>
    </Link>
  );
}
