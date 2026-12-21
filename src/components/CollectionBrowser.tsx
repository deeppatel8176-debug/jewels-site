"use client";

import React, { useMemo, useState } from "react";
import { SlidersHorizontal, X } from "lucide-react";
import { ProductCard } from "@/components/ProductCard";
import { calculatePriceBreakup } from "@/lib/pricing";
import type { Category, MetalRate, Product } from "@/types/jewellery";

const PURITY_OPTIONS = ["22K", "18K", "Rose Gold", "950 Platinum", "925 Silver"] as const;
const OCCASION_OPTIONS = ["Bridal", "Festive", "Daily Wear", "Gifting"] as const;
const PRICE_RANGES = [
  { id: "all", label: "All Prices" },
  { id: "under-50k", label: "Under ₹50,000" },
  { id: "50k-150k", label: "₹50,000 – ₹1,50,000" },
  { id: "150k-350k", label: "₹1,50,000 – ₹3,50,000" },
  { id: "above-350k", label: "Above ₹3,50,000" },
] as const;
const WEIGHT_RANGES = [
  { id: "all", label: "All Weights" },
  { id: "under-5", label: "Under 5g" },
  { id: "5-20", label: "5g – 20g" },
  { id: "20-50", label: "20g – 50g" },
  { id: "above-50", label: "50g & Above" },
] as const;

export function CollectionBrowser({
  products,
  rates,
  category,
}: {
  products: Product[];
  rates: MetalRate[];
  category: Category | null;
}) {
  const [selectedPurities, setSelectedPurities] = useState<string[]>([]);
  const [selectedOccasions, setSelectedOccasions] = useState<string[]>([]);
  const [priceRange, setPriceRange] = useState<string>("all");
  const [weightRange, setWeightRange] = useState<string>("all");
  const [availability, setAvailability] = useState<"all" | "in-stock" | "made-to-order">("all");
  const [sortBy, setSortBy] = useState<"featured" | "price-asc" | "price-desc">("featured");
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  const toggleItem = (list: string[], value: string, setter: (v: string[]) => void) => {
    setter(list.includes(value) ? list.filter((i) => i !== value) : [...list, value]);
  };

  const filtered = useMemo(() => {
    const withPrice = products.map((p) => ({
      product: p,
      price: calculatePriceBreakup(p, rates, p.variants[0] ?? null).totalPrice,
      inStock: p.variants.some((v) => v.stock_quantity > 0) && !p.is_made_to_order,
    }));

    const out = withPrice.filter(({ product, price, inStock }) => {
      if (selectedPurities.length > 0) {
        const matchesPurity = selectedPurities.some((sel) => {
          if (sel === "Rose Gold") return product.metal_type === "Rose Gold";
          return product.purity === sel;
        });
        if (!matchesPurity) return false;
      }

      if (selectedOccasions.length > 0 && !selectedOccasions.includes(product.occasion)) {
        return false;
      }

      if (priceRange === "under-50k" && price >= 50000) return false;
      if (priceRange === "50k-150k" && (price < 50000 || price > 150000)) return false;
      if (priceRange === "150k-350k" && (price < 150000 || price > 350000)) return false;
      if (priceRange === "above-350k" && price <= 350000) return false;

      const w = product.net_weight_grams;
      if (weightRange === "under-5" && w >= 5) return false;
      if (weightRange === "5-20" && (w < 5 || w > 20)) return false;
      if (weightRange === "20-50" && (w < 20 || w > 50)) return false;
      if (weightRange === "above-50" && w <= 50) return false;

      if (availability === "in-stock" && !inStock) return false;
      if (availability === "made-to-order" && !product.is_made_to_order) return false;

      return true;
    });

    if (sortBy === "price-asc") out.sort((a, b) => a.price - b.price);
    if (sortBy === "price-desc") out.sort((a, b) => b.price - a.price);

    return out.map((o) => o.product);
  }, [
    products,
    rates,
    selectedPurities,
    selectedOccasions,
    priceRange,
    weightRange,
    availability,
    sortBy,
  ]);

  const clearAll = () => {
    setSelectedPurities([]);
    setSelectedOccasions([]);
    setPriceRange("all");
    setWeightRange("all");
    setAvailability("all");
  };

  const filterPanel = (
    <div className="space-y-6">
      <div className="flex items-center justify-between border-b border-[#E6DFD3] pb-3">
        <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[#1C1917]">
          Refine Selection
        </span>
        <button
          type="button"
          onClick={clearAll}
          className="text-xs font-medium text-[#B8860B] hover:underline"
        >
          Reset
        </button>
      </div>

      {/* Metal Purity */}
      <div>
        <h3 className="text-xs font-semibold uppercase tracking-wider text-[#1C1917]">
          Metal &amp; Purity
        </h3>
        <div className="mt-2.5 space-y-2">
          {PURITY_OPTIONS.map((purity) => (
            <label key={purity} className="flex cursor-pointer items-center gap-2.5 text-sm">
              <input
                type="checkbox"
                checked={selectedPurities.includes(purity)}
                onChange={() => toggleItem(selectedPurities, purity, setSelectedPurities)}
                className="h-4 w-4 accent-[#B8860B]"
              />
              <span>{purity === "22K" ? "22K Gold (916)" : purity === "18K" ? "18K Gold (750)" : purity}</span>
            </label>
          ))}
        </div>
      </div>

      {/* Occasion */}
      <div>
        <h3 className="text-xs font-semibold uppercase tracking-wider text-[#1C1917]">
          Occasion
        </h3>
        <div className="mt-2.5 space-y-2">
          {OCCASION_OPTIONS.map((occ) => (
            <label key={occ} className="flex cursor-pointer items-center gap-2.5 text-sm">
              <input
                type="checkbox"
                checked={selectedOccasions.includes(occ)}
                onChange={() => toggleItem(selectedOccasions, occ, setSelectedOccasions)}
                className="h-4 w-4 accent-[#B8860B]"
              />
              <span>{occ}</span>
            </label>
          ))}
        </div>
      </div>

      {/* Price Range */}
      <div>
        <h3 className="text-xs font-semibold uppercase tracking-wider text-[#1C1917]">
          Price Range
        </h3>
        <div className="mt-2.5 space-y-2">
          {PRICE_RANGES.map((r) => (
            <label key={r.id} className="flex cursor-pointer items-center gap-2.5 text-sm">
              <input
                type="radio"
                name="priceRange"
                checked={priceRange === r.id}
                onChange={() => setPriceRange(r.id)}
                className="h-4 w-4 accent-[#B8860B]"
              />
              <span>{r.label}</span>
            </label>
          ))}
        </div>
      </div>

      {/* Weight */}
      <div>
        <h3 className="text-xs font-semibold uppercase tracking-wider text-[#1C1917]">
          Net Weight (Grams)
        </h3>
        <div className="mt-2.5 space-y-2">
          {WEIGHT_RANGES.map((w) => (
            <label key={w.id} className="flex cursor-pointer items-center gap-2.5 text-sm">
              <input
                type="radio"
                name="weightRange"
                checked={weightRange === w.id}
                onChange={() => setWeightRange(w.id)}
                className="h-4 w-4 accent-[#B8860B]"
              />
              <span>{w.label}</span>
            </label>
          ))}
        </div>
      </div>

      {/* Availability */}
      <div>
        <h3 className="text-xs font-semibold uppercase tracking-wider text-[#1C1917]">
          Dispatch Readiness
        </h3>
        <div className="mt-2.5 space-y-2 text-sm">
          {[
            { id: "all", label: "All Pieces" },
            { id: "in-stock", label: "In-Stock Ready to Ship" },
            { id: "made-to-order", label: "Made-to-Order Bespoke" },
          ].map((opt) => (
            <label key={opt.id} className="flex cursor-pointer items-center gap-2.5">
              <input
                type="radio"
                name="availability"
                checked={availability === opt.id}
                onChange={() =>
                  setAvailability(opt.id as "all" | "in-stock" | "made-to-order")
                }
                className="h-4 w-4 accent-[#B8860B]"
              />
              <span>{opt.label}</span>
            </label>
          ))}
        </div>
      </div>
    </div>
  );

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      {/* Header */}
      <div className="border-b border-[#E6DFD3] pb-6">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#B8860B]">
          Gunvantlal &amp; Sons Collection
        </p>
        <h1 className="mt-1 font-serif text-3xl font-semibold text-[#1C1917] sm:text-5xl">
          {category ? category.name : "All Fine Jewellery"}
        </h1>
        <p className="mt-2 max-w-2xl text-sm text-[#1C1917]/70">
          {category
            ? category.description
            : "Every creation is BIS HUID hallmarked or IGI/GIA certified with live Surat bullion pricing."}
        </p>
      </div>

      {/* Toolbar */}
      <div className="my-6 flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => setMobileFiltersOpen(true)}
            className="inline-flex items-center gap-2 border border-[#E6DFD3] bg-white px-4 py-2 text-xs font-semibold uppercase tracking-wider lg:hidden"
          >
            <SlidersHorizontal className="h-4 w-4 text-[#B8860B]" />
            Filters
          </button>
          <p className="text-xs text-[#1C1917]/65">
            Showing <span className="font-semibold text-[#1C1917]">{filtered.length}</span>{" "}
            {filtered.length === 1 ? "creation" : "creations"}
          </p>
        </div>

        <div className="flex items-center gap-2">
          <label htmlFor="sort" className="text-xs text-[#1C1917]/65">
            Sort:
          </label>
          <select
            id="sort"
            value={sortBy}
            onChange={(e) =>
              setSortBy(e.target.value as "featured" | "price-asc" | "price-desc")
            }
            className="rounded-full border border-[#E8E1D5] bg-white px-4 py-2 text-xs font-medium outline-none focus:border-[#B8860B]"
          >
            <option value="featured">Curated Featured</option>
            <option value="price-asc">Price: Low to High</option>
            <option value="price-desc">Price: High to Low</option>
          </select>
        </div>
      </div>

      {/* Grid + Sidebar */}
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-4">
        <aside className="hidden h-fit rounded-2xl border border-[#E8E1D5] bg-white p-5 shadow-luxury lg:block">{filterPanel}</aside>

        <div className="lg:col-span-3">
          {filtered.length === 0 ? (
            <div className="border border-[#E6DFD3] bg-white p-12 text-center">
              <p className="font-serif text-2xl text-[#1C1917]">
                No pieces match your current filters
              </p>
              <button
                type="button"
                onClick={clearAll}
                className="mt-4 bg-[#1C1917] px-6 py-2.5 text-xs font-semibold uppercase tracking-widest text-[#FAF8F5]"
              >
                Clear All Filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-3">
              {filtered.map((product) => (
                <ProductCard key={product.id} product={product} rates={rates} />
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Mobile Filter Drawer */}
      {mobileFiltersOpen && (
        <div className="fixed inset-0 z-50 flex bg-black/50 lg:hidden">
          <div className="h-full w-80 overflow-y-auto bg-[#FAF8F5] p-6">
            <div className="mb-4 flex items-center justify-between">
              <span className="font-serif text-xl font-semibold">Filters</span>
              <button
                type="button"
                onClick={() => setMobileFiltersOpen(false)}
                aria-label="Close filters"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            {filterPanel}
          </div>
        </div>
      )}
    </div>
  );
}
