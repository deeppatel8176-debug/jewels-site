"use client";

import Link from "next/link";
import { Minus, Plus, ShieldCheck, ShoppingBag, Trash2 } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { formatINR } from "@/lib/format";

export default function CartPage() {
  const {
    items,
    updateQuantity,
    removeItem,
    subtotal,
    gstAmount,
    totalAmount,
  } = useCart();

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <h1 className="font-serif text-3xl font-semibold text-[#1C1917] sm:text-4xl">
        Your Jewellery Bag
      </h1>

      {items.length === 0 ? (
        <div className="mt-8 border border-[#E6DFD3] bg-white p-12 text-center">
          <ShoppingBag className="mx-auto mb-3 h-10 w-10 text-[#B8860B]/60" />
          <p className="font-serif text-2xl text-[#1C1917]">Your bag is empty</p>
          <p className="mt-2 text-sm text-[#1C1917]/65">
            Discover our BIS 916 HUID hallmarked gold and IGI-certified diamond creations.
          </p>
          <Link
            href="/collections/all"
            className="mt-6 inline-block bg-[#1C1917] px-7 py-3 text-xs font-semibold uppercase tracking-widest text-[#FAF8F5] hover:bg-[#B8860B]"
          >
            Browse Collections
          </Link>
        </div>
      ) : (
        <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="space-y-4 lg:col-span-8">
            {items.map((item) => (
              <div
                key={item.variantId}
                className="flex flex-col gap-4 border border-[#E6DFD3] bg-white p-5 sm:flex-row"
              >
                <img
                  src={item.imageUrl}
                  alt={item.title}
                  className="h-28 w-28 shrink-0 border border-[#E6DFD3] bg-[#F7F4EE] object-cover"
                />
                <div className="flex flex-1 flex-col justify-between">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <Link
                        href={`/products/${item.slug}`}
                        className="font-serif text-xl font-semibold text-[#1C1917] hover:text-[#B8860B]"
                      >
                        {item.title}
                      </Link>
                      <p className="mt-1 text-xs text-[#1C1917]/65">
                        SKU: {item.sku} • {item.purity} {item.metalColor} • {item.size} •{" "}
                        {item.netWeightGrams}g
                      </p>
                      {item.huidCode && (
                        <p className="mt-1 inline-flex items-center gap-1 text-[11px] font-semibold text-[#064E3B]">
                          <ShieldCheck className="h-3.5 w-3.5" />
                          {item.certificateLab ?? "BIS"} HUID: {item.huidCode}
                        </p>
                      )}
                    </div>
                    <button
                      type="button"
                      onClick={() => removeItem(item.variantId)}
                      className="text-[#1C1917]/40 hover:text-red-700"
                      aria-label="Remove item"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>

                  <div className="mt-4 flex items-center justify-between border-t border-[#F3EFE8] pt-3">
                    <div className="flex items-center border border-[#E6DFD3]">
                      <button
                        type="button"
                        onClick={() => updateQuantity(item.variantId, item.quantity - 1)}
                        className="px-3 py-1.5 hover:bg-[#F3EFE8]"
                      >
                        <Minus className="h-3.5 w-3.5" />
                      </button>
                      <span className="px-4 text-xs font-semibold">{item.quantity}</span>
                      <button
                        type="button"
                        onClick={() => updateQuantity(item.variantId, item.quantity + 1)}
                        className="px-3 py-1.5 hover:bg-[#F3EFE8]"
                      >
                        <Plus className="h-3.5 w-3.5" />
                      </button>
                    </div>
                    <div className="text-right">
                      <p className="font-serif text-xl font-semibold text-[#1C1917]">
                        {formatINR(item.unitPrice * item.quantity)}
                      </p>
                      <p className="text-[11px] text-[#1C1917]/55">Incl. 3% GST</p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <aside className="h-fit border border-[#E6DFD3] bg-white p-6 lg:col-span-4">
            <h2 className="font-serif text-2xl font-semibold text-[#1C1917]">
              Order Summary
            </h2>
            <div className="mt-4 space-y-2.5 text-sm text-[#1C1917]/80">
              <div className="flex justify-between">
                <span>Subtotal (Excl. GST)</span>
                <span>{formatINR(subtotal)}</span>
              </div>
              <div className="flex justify-between">
                <span>GST (3%)</span>
                <span>{formatINR(gstAmount)}</span>
              </div>
              <div className="flex justify-between">
                <span>Insured Vault Shipping</span>
                <span className="font-semibold text-[#064E3B]">Complimentary</span>
              </div>
              <div className="flex justify-between border-t border-[#E6DFD3] pt-3 text-base font-semibold text-[#1C1917]">
                <span>Total Payable</span>
                <span className="font-serif text-2xl">{formatINR(totalAmount)}</span>
              </div>
            </div>

            {totalAmount > 200000 && (
              <p className="mt-4 border border-[#B8860B]/40 bg-[#B8860B]/10 p-3 text-xs text-[#1C1917]">
                <strong>Compliance Note:</strong> As per Govt. of India rules, PAN
                verification is required at checkout for orders above ₹2,00,000.
              </p>
            )}

            <Link
              href="/checkout"
              className="mt-6 flex w-full items-center justify-center bg-[#1C1917] py-4 text-xs font-semibold uppercase tracking-[0.18em] text-[#FAF8F5] hover:bg-[#B8860B]"
            >
              Proceed to Insured Checkout
            </Link>
          </aside>
        </div>
      )}
    </div>
  );
}
