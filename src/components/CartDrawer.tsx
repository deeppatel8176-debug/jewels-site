"use client";

import React from "react";
import Link from "next/link";
import { Minus, Plus, ShieldCheck, ShoppingBag, Trash2, X } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { formatINR } from "@/lib/format";

export function CartDrawer() {
  const {
    items,
    isDrawerOpen,
    closeDrawer,
    updateQuantity,
    removeItem,
    subtotal,
    gstAmount,
    totalAmount,
  } = useCart();

  if (!isDrawerOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-black/45 backdrop-blur-xs">
      <div className="flex h-full w-full max-w-md flex-col bg-[#FAF8F5] shadow-2xl">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-[#E6DFD3] px-6 py-4">
          <div className="flex items-center gap-2.5">
            <ShoppingBag className="h-5 w-5 text-[#B8860B]" />
            <h2 className="font-serif text-xl font-semibold text-[#1C1917]">
              Your Jewellery Bag
            </h2>
          </div>
          <button
            type="button"
            onClick={closeDrawer}
            className="rounded-full p-1.5 text-[#1C1917]/70 hover:bg-[#F3EFE8]"
            aria-label="Close bag"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Items */}
        <div className="flex-1 overflow-y-auto px-6 py-4">
          {items.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center text-center">
              <ShoppingBag className="mb-3 h-10 w-10 text-[#B8860B]/50" />
              <p className="font-serif text-xl text-[#1C1917]">
                Your bag is currently empty
              </p>
              <p className="mt-1 text-sm text-[#1C1917]/65">
                Explore our BIS 916 hallmarked gold &amp; IGI-certified diamond creations.
              </p>
              <Link
                href="/collections/all"
                onClick={closeDrawer}
                className="mt-5 border border-[#1C1917] px-6 py-2.5 text-xs font-semibold uppercase tracking-widest text-[#1C1917] hover:bg-[#1C1917] hover:text-[#FAF8F5]"
              >
                Explore Collections
              </Link>
            </div>
          ) : (
            <ul className="divide-y divide-[#E6DFD3]">
              {items.map((item) => (
                <li key={item.variantId} className="flex gap-4 py-4">
                  <img
                    src={item.imageUrl}
                    alt={item.title}
                    className="h-20 w-20 shrink-0 border border-[#E6DFD3] bg-white object-cover"
                  />
                  <div className="flex flex-1 flex-col justify-between">
                    <div>
                      <div className="flex items-start justify-between gap-2">
                        <Link
                          href={`/products/${item.slug}`}
                          onClick={closeDrawer}
                          className="font-serif text-base font-semibold leading-snug text-[#1C1917] hover:text-[#B8860B]"
                        >
                          {item.title}
                        </Link>
                        <button
                          type="button"
                          onClick={() => removeItem(item.variantId)}
                          className="text-[#1C1917]/40 hover:text-red-700"
                          aria-label={`Remove ${item.title}`}
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                      <p className="mt-0.5 text-xs text-[#1C1917]/65">
                        {item.purity} {item.metalColor} • {item.size} • {item.netWeightGrams}g
                      </p>
                      {item.huidCode && (
                        <span className="mt-1 inline-flex items-center gap-1 text-[10px] font-semibold uppercase tracking-wider text-[#064E3B]">
                          <ShieldCheck className="h-3 w-3" />
                          {item.certificateLab ?? "BIS"} • HUID {item.huidCode}
                        </span>
                      )}
                    </div>

                    <div className="mt-3 flex items-center justify-between">
                      <div className="flex items-center border border-[#E6DFD3] bg-white">
                        <button
                          type="button"
                          onClick={() => updateQuantity(item.variantId, item.quantity - 1)}
                          className="px-2 py-1 text-[#1C1917]/70 hover:bg-[#F3EFE8]"
                          aria-label="Decrease quantity"
                        >
                          <Minus className="h-3 w-3" />
                        </button>
                        <span className="px-2.5 text-xs font-semibold">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => updateQuantity(item.variantId, item.quantity + 1)}
                          className="px-2 py-1 text-[#1C1917]/70 hover:bg-[#F3EFE8]"
                          aria-label="Increase quantity"
                        >
                          <Plus className="h-3 w-3" />
                        </button>
                      </div>
                      <p className="text-sm font-semibold text-[#1C1917]">
                        {formatINR(item.unitPrice * item.quantity)}
                      </p>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Footer */}
        {items.length > 0 && (
          <div className="border-t border-[#E6DFD3] bg-white px-6 py-5">
            <div className="space-y-1.5 text-xs text-[#1C1917]/75">
              <div className="flex justify-between">
                <span>Subtotal (Excl. GST)</span>
                <span>{formatINR(subtotal)}</span>
              </div>
              <div className="flex justify-between">
                <span>Jewellery GST (3%)</span>
                <span>{formatINR(gstAmount)}</span>
              </div>
              <div className="flex justify-between">
                <span>Insured Vault Transit</span>
                <span className="font-semibold text-[#064E3B]">Complimentary</span>
              </div>
            </div>
            <div className="mt-3 flex items-center justify-between border-t border-[#E6DFD3] pt-3">
              <span className="text-sm font-semibold uppercase tracking-wider text-[#1C1917]">
                Total Payable
              </span>
              <span className="font-serif text-2xl font-semibold text-[#1C1917]">
                {formatINR(totalAmount)}
              </span>
            </div>

            <div className="mt-4 grid grid-cols-2 gap-3">
              <Link
                href="/cart"
                onClick={closeDrawer}
                className="flex items-center justify-center border border-[#1C1917] py-3 text-xs font-semibold uppercase tracking-widest text-[#1C1917] hover:bg-[#F3EFE8]"
              >
                View Bag
              </Link>
              <Link
                href="/checkout"
                onClick={closeDrawer}
                className="flex items-center justify-center bg-[#1C1917] py-3 text-xs font-semibold uppercase tracking-widest text-[#FAF8F5] hover:bg-[#B8860B] transition-colors"
              >
                Checkout
              </Link>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
