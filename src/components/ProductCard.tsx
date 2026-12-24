import Link from "next/link";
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

  return (
    <Link href={`/products/${product.slug}`} className="group flex flex-col">
      <div className="relative aspect-square overflow-hidden rounded-2xl bg-[#F3EFE8]">
        <img
          src={imageUrl}
          alt={product.title}
          className="h-full w-full object-cover transition duration-700 ease-out group-hover:scale-105"
        />
        <span className="absolute left-3 top-3 rounded-full bg-white/90 px-2.5 py-0.5 text-[10px] font-medium uppercase tracking-wider text-[#1C1917] backdrop-blur-xs">
          {product.purity}
        </span>
      </div>

      <div className="pt-4">
        <h3 className="font-serif text-lg font-medium leading-snug text-[#1C1917] transition-colors group-hover:text-[#B8860B]">
          {product.title}
        </h3>
        <div className="mt-1 flex items-center justify-between text-sm text-[#1C1917]/75 tabular-nums">
          <span className="font-semibold text-[#1C1917]">
            {formatINR(breakup.totalPrice)}
          </span>
          <span className="text-xs text-[#1C1917]/50">
            {product.net_weight_grams}g
          </span>
        </div>
      </div>
    </Link>
  );
}
