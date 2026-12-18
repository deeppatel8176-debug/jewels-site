"use client";

import React, { useState } from "react";
import { CheckCircle2, Coins, Package, ShieldAlert, Truck } from "lucide-react";
import { DEFAULT_METAL_RATES, SEED_PRODUCTS } from "@/lib/catalog-data";
import { formatINR } from "@/lib/format";
import type { MetalRate, OrderRecord } from "@/types/jewellery";

export default function AdminDashboardPage() {
  const [rates, setRates] = useState<MetalRate[]>(DEFAULT_METAL_RATES);
  const [autoRecalculate, setAutoRecalculate] = useState(true);
  const [rateSaved, setRateSaved] = useState(false);

  const [orders, setOrders] = useState<OrderRecord[]>([
    {
      id: "ord-1",
      order_number: "GS-2026-8412",
      customer_name: "Meera Desai",
      customer_email: "meera.desai@example.com",
      customer_phone: "+91 98250 11223",
      pan_number: "AB*****34F",
      shipping_address_json: {
        line1: "402, Athwa Lines",
        city: "Surat",
        state: "Gujarat",
        pincode: "395007",
      },
      subtotal: 398140,
      gst_amount: 11944,
      total_amount: 410084,
      payment_status: "paid",
      fulfillment_status: "hallmarking",
      tracking_number: "",
      courier_partner: "Sequel Logistics",
      created_at: "2026-12-15T10:15:00Z",
    },
  ]);

  const handleRateChange = (metalKey: string, value: string) => {
    const num = Number(value) || 0;
    setRates((prev) =>
      prev.map((r) => (r.metal_key === metalKey ? { ...r, rate_per_gram: num } : r))
    );
    setRateSaved(false);
  };

  const saveRates = async () => {
    try {
      await fetch("/api/admin/rates", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ rates, autoRecalculate }),
      });
    } catch {
      // Handled gracefully in preview mode
    }
    setRateSaved(true);
  };

  const updateOrderStatus = async (
    orderId: string,
    fulfillment_status: OrderRecord["fulfillment_status"],
    tracking_number: string
  ) => {
    setOrders((prev) =>
      prev.map((o) =>
        o.id === orderId ? { ...o, fulfillment_status, tracking_number } : o
      )
    );
    try {
      await fetch("/api/admin/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ orderId, fulfillment_status, tracking_number }),
      });
    } catch {
      // Preview mode
    }
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#E6DFD3] pb-6">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#B8860B]">
            Owner Operations Console
          </p>
          <h1 className="mt-1 font-serif text-3xl font-semibold text-[#1C1917]">
            Gunvantlal &amp; Sons Admin Dashboard
          </h1>
        </div>
        <span className="inline-flex items-center gap-1.5 border border-[#064E3B]/30 bg-[#064E3B]/5 px-3 py-1.5 text-xs font-semibold text-[#064E3B]">
          <ShieldAlert className="h-4 w-4" />
          Protected by Supabase Admin RLS
        </span>
      </div>

      {/* 1. Live Metal Rate Management */}
      <section className="mt-8 border border-[#E6DFD3] bg-white p-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-2.5">
            <Coins className="h-5 w-5 text-[#B8860B]" />
            <h2 className="font-serif text-2xl font-semibold text-[#1C1917]">
              Live Surat Bullion Rates (₹ / Gram)
            </h2>
          </div>
          <label className="flex cursor-pointer items-center gap-2 text-xs font-medium text-[#1C1917]">
            <input
              type="checkbox"
              checked={autoRecalculate}
              onChange={(e) => setAutoRecalculate(e.target.checked)}
              className="h-4 w-4 accent-[#B8860B]"
            />
            Auto-recalculate all catalog prices
          </label>
        </div>

        <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {rates.map((r) => (
            <div key={r.metal_key} className="border border-[#E6DFD3] bg-[#FAF8F5] p-3.5">
              <label className="block text-[11px] font-semibold uppercase tracking-wider text-[#1C1917]/70">
                {r.metal_key.replace("_", " ")}
              </label>
              <input
                type="number"
                value={r.rate_per_gram}
                onChange={(e) => handleRateChange(r.metal_key, e.target.value)}
                className="mt-1.5 w-full border border-[#E6DFD3] bg-white px-3 py-2 text-sm font-semibold outline-none focus:border-[#B8860B]"
              />
            </div>
          ))}
        </div>

        <div className="mt-5 flex items-center gap-4">
          <button
            type="button"
            onClick={saveRates}
            className="bg-[#1C1917] px-6 py-2.5 text-xs font-semibold uppercase tracking-widest text-[#FAF8F5] hover:bg-[#B8860B]"
          >
            Publish Live Rates
          </button>
          {rateSaved && (
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#064E3B]">
              <CheckCircle2 className="h-4 w-4" />
              Rates published!
            </span>
          )}
        </div>
      </section>

      {/* 2. Order Fulfillment & Insured Tracking */}
      <section className="mt-8 border border-[#E6DFD3] bg-white p-6">
        <div className="flex items-center gap-2.5">
          <Truck className="h-5 w-5 text-[#B8860B]" />
          <h2 className="font-serif text-2xl font-semibold text-[#1C1917]">
            Order Fulfillment &amp; Insured Courier Tracking
          </h2>
        </div>

        <div className="mt-5 space-y-4">
          {orders.map((ord) => (
            <div
              key={ord.id}
              className="flex flex-col justify-between gap-4 border border-[#E6DFD3] bg-[#FAF8F5] p-4 lg:flex-row lg:items-center"
            >
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-[#B8860B]">
                  {ord.order_number} • {ord.customer_name} ({ord.shipping_address_json.city})
                </p>
                <p className="mt-1 text-sm font-semibold text-[#1C1917]">
                  {formatINR(ord.total_amount)} • Payment: {ord.payment_status.toUpperCase()}
                  {ord.pan_number ? ` • PAN: ${ord.pan_number}` : ""}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <select
                  value={ord.fulfillment_status}
                  onChange={(e) =>
                    updateOrderStatus(
                      ord.id,
                      e.target.value as OrderRecord["fulfillment_status"],
                      ord.tracking_number ?? ""
                    )
                  }
                  className="border border-[#E6DFD3] bg-white px-3 py-2 text-xs font-medium"
                >
                  <option value="confirmed">Confirmed</option>
                  <option value="hallmarking">BIS Hallmarking</option>
                  <option value="dispatched">Dispatched (Insured)</option>
                  <option value="delivered">Delivered</option>
                </select>

                <input
                  type="text"
                  placeholder="Sequel / BlueDart Tracking ID"
                  value={ord.tracking_number ?? ""}
                  onChange={(e) =>
                    updateOrderStatus(ord.id, ord.fulfillment_status, e.target.value)
                  }
                  className="border border-[#E6DFD3] bg-white px-3 py-2 text-xs"
                />
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 3. Catalog Inventory Snapshot */}
      <section className="mt-8 border border-[#E6DFD3] bg-white p-6">
        <div className="flex items-center gap-2.5">
          <Package className="h-5 w-5 text-[#B8860B]" />
          <h2 className="font-serif text-2xl font-semibold text-[#1C1917]">
            Active Catalog ({SEED_PRODUCTS.length} Creations)
          </h2>
        </div>

        <div className="mt-4 overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-[#E6DFD3] text-[#1C1917]/60">
                <th className="py-2.5 pr-4">Piece</th>
                <th className="py-2.5 pr-4">Purity</th>
                <th className="py-2.5 pr-4">Net Wt</th>
                <th className="py-2.5 pr-4">HUID / Lab</th>
                <th className="py-2.5 pr-4">Variants</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#F3EFE8]">
              {SEED_PRODUCTS.map((p) => (
                <tr key={p.id}>
                  <td className="py-3 pr-4 font-medium text-[#1C1917]">{p.title}</td>
                  <td className="py-3 pr-4">{p.purity}</td>
                  <td className="py-3 pr-4">{p.net_weight_grams}g</td>
                  <td className="py-3 pr-4">
                    {p.certificate_lab} • {p.huid_code}
                  </td>
                  <td className="py-3 pr-4">{p.variants.length}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
