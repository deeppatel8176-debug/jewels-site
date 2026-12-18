"use client";

import React, { useState } from "react";
import Link from "next/link";
import Script from "next/script";
import { AlertCircle, CheckCircle2, Lock, ShieldCheck } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { formatINR, isValidGSTIN, isValidPAN } from "@/lib/format";
import { PAN_MANDATORY_THRESHOLD } from "@/lib/pricing";

declare global {
  interface Window {
    Razorpay?: new (options: Record<string, unknown>) => {
      open: () => void;
    };
  }
}

export default function CheckoutPage() {
  const { items, subtotal, gstAmount, totalAmount, clearCart } = useCart();

  const [customerName, setCustomerName] = useState("");
  const [customerEmail, setCustomerEmail] = useState("");
  const [customerPhone, setCustomerPhone] = useState("");
  const [line1, setLine1] = useState("");
  const [line2, setLine2] = useState("");
  const [city, setCity] = useState("");
  const [state, setState] = useState("Gujarat");
  const [pincode, setPincode] = useState("");
  const [billingGstin, setBillingGstin] = useState("");
  const [panNumber, setPanNumber] = useState("");

  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [orderConfirmation, setOrderConfirmation] = useState<{
    orderNumber: string;
    totalAmount: number;
    paymentId?: string;
    demoMode?: boolean;
  } | null>(null);

  const requiresPan = totalAmount > PAN_MANDATORY_THRESHOLD;

  const handleCheckout = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (items.length === 0) {
      setError("Your jewellery bag is empty.");
      return;
    }

    if (requiresPan && !isValidPAN(panNumber)) {
      setError(
        "Orders above ₹2,00,000 require a valid 10-character PAN number (e.g. ABCDE1234F)."
      );
      return;
    }

    if (billingGstin.trim() && !isValidGSTIN(billingGstin)) {
      setError("Please enter a valid 15-character Billing GSTIN or leave it blank.");
      return;
    }

    setSubmitting(true);

    try {
      const res = await fetch("/api/checkout/create-order", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          customerName,
          customerEmail,
          customerPhone,
          billingGstin: billingGstin.trim() || null,
          panNumber: panNumber.trim().toUpperCase() || null,
          shippingAddress: { line1, line2, city, state, pincode },
          items: items.map((i) => ({
            productId: i.productId,
            variantId: i.variantId,
            quantity: i.quantity,
          })),
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error ?? "Unable to initiate checkout.");
      }

      if (data.demoMode || !window.Razorpay || !data.razorpayKeyId) {
        clearCart();
        setOrderConfirmation({
          orderNumber: data.orderNumber,
          totalAmount: data.totalAmount,
          demoMode: true,
        });
        return;
      }

      const rzp = new window.Razorpay({
        key: data.razorpayKeyId,
        amount: Math.round(data.totalAmount * 100),
        currency: "INR",
        name: "Gunvantlal & Sons",
        description: `Order ${data.orderNumber}`,
        order_id: data.razorpayOrderId,
        prefill: {
          name: customerName,
          email: customerEmail,
          contact: customerPhone,
        },
        theme: { color: "#1C1917" },
        handler: (response: { razorpay_payment_id: string }) => {
          clearCart();
          setOrderConfirmation({
            orderNumber: data.orderNumber,
            totalAmount: data.totalAmount,
            paymentId: response.razorpay_payment_id,
          });
        },
      });
      rzp.open();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Checkout failed.");
    } finally {
      setSubmitting(false);
    }
  };

  if (orderConfirmation) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-16 text-center sm:px-6">
        <div className="border border-[#E6DFD3] bg-white p-8 sm:p-12">
          <CheckCircle2 className="mx-auto h-14 w-14 text-[#064E3B]" />
          <p className="mt-4 text-xs font-semibold uppercase tracking-[0.2em] text-[#B8860B]">
            Order Recorded
          </p>
          <h1 className="mt-2 font-serif text-3xl font-semibold text-[#1C1917]">
            Thank You for Choosing Gunvantlal &amp; Sons
          </h1>
          <p className="mt-3 text-sm text-[#1C1917]/75">
            Order Reference:{" "}
            <span className="font-semibold text-[#1C1917]">
              {orderConfirmation.orderNumber}
            </span>{" "}
            • Payable:{" "}
            <span className="font-semibold text-[#1C1917]">
              {formatINR(orderConfirmation.totalAmount)}
            </span>
          </p>
          {orderConfirmation.paymentId && (
            <p className="mt-1 text-xs text-[#064E3B]">
              Razorpay Payment ID: {orderConfirmation.paymentId}
            </p>
          )}
          {orderConfirmation.demoMode && (
            <p className="mt-3 bg-[#FAF8F5] p-3 text-xs text-[#1C1917]/70">
              Preview Mode: Razorpay live modal is bypassed because{" "}
              <code>RAZORPAY_KEY_SECRET</code> is not configured in environment
              variables.
            </p>
          )}
          <div className="mt-8 flex justify-center gap-4">
            <Link
              href="/account"
              className="bg-[#1C1917] px-6 py-3 text-xs font-semibold uppercase tracking-widest text-[#FAF8F5] hover:bg-[#B8860B]"
            >
              View in Account
            </Link>
            <Link
              href="/collections/all"
              className="border border-[#E6DFD3] px-6 py-3 text-xs font-semibold uppercase tracking-widest text-[#1C1917]"
            >
              Continue Browsing
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <>
      <Script src="https://checkout.razorpay.com/v1/checkout.js" strategy="lazyOnload" />
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="mb-8 flex items-center justify-between border-b border-[#E6DFD3] pb-5">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#B8860B]">
              100% Insured Checkout
            </p>
            <h1 className="mt-1 font-serif text-3xl font-semibold text-[#1C1917]">
              Shipping &amp; Compliance Details
            </h1>
          </div>
          <span className="hidden items-center gap-1.5 text-xs font-medium text-[#064E3B] sm:inline-flex">
            <Lock className="h-4 w-4" />
            256-Bit Encrypted Razorpay Gateway
          </span>
        </div>

        <form onSubmit={handleCheckout} className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="space-y-6 lg:col-span-7">
            {error && (
              <div className="flex items-start gap-2.5 border border-red-300 bg-red-50 p-4 text-xs text-red-800">
                <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                <span>{error}</span>
              </div>
            )}

            <div className="border border-[#E6DFD3] bg-white p-6">
              <h2 className="font-serif text-xl font-semibold text-[#1C1917]">
                1. Patron Contact &amp; KYC
              </h2>
              <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="sm:col-span-2">
                  <label className="block text-xs font-medium text-[#1C1917]/80">
                    Full Name (as on Govt. ID for Insured Handover) *
                  </label>
                  <input
                    type="text"
                    required
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    className="mt-1 w-full border border-[#E6DFD3] px-3.5 py-2.5 text-sm outline-none focus:border-[#B8860B]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-[#1C1917]/80">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    required
                    value={customerEmail}
                    onChange={(e) => setCustomerEmail(e.target.value)}
                    className="mt-1 w-full border border-[#E6DFD3] px-3.5 py-2.5 text-sm outline-none focus:border-[#B8860B]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-[#1C1917]/80">
                    Mobile Number (for OTP Delivery) *
                  </label>
                  <input
                    type="tel"
                    required
                    value={customerPhone}
                    onChange={(e) => setCustomerPhone(e.target.value)}
                    placeholder="+91 98250 12345"
                    className="mt-1 w-full border border-[#E6DFD3] px-3.5 py-2.5 text-sm outline-none focus:border-[#B8860B]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium text-[#1C1917]/80">
                    PAN Number {requiresPan ? "*" : "(Optional under ₹2,00,000)"}
                  </label>
                  <input
                    type="text"
                    required={requiresPan}
                    maxLength={10}
                    value={panNumber}
                    onChange={(e) => setPanNumber(e.target.value.toUpperCase())}
                    placeholder="ABCDE1234F"
                    className="mt-1 w-full border border-[#E6DFD3] px-3.5 py-2.5 text-sm uppercase outline-none focus:border-[#B8860B]"
                  />
                  {requiresPan && (
                    <p className="mt-1 text-[11px] text-[#B8860B]">
                      Mandatory by Income Tax Act for jewellery orders above ₹2,00,000.
                    </p>
                  )}
                </div>

                <div>
                  <label className="block text-xs font-medium text-[#1C1917]/80">
                    Billing GSTIN (Optional for Corporate / B2B)
                  </label>
                  <input
                    type="text"
                    maxLength={15}
                    value={billingGstin}
                    onChange={(e) => setBillingGstin(e.target.value.toUpperCase())}
                    placeholder="24AAAAA0000A1Z5"
                    className="mt-1 w-full border border-[#E6DFD3] px-3.5 py-2.5 text-sm uppercase outline-none focus:border-[#B8860B]"
                  />
                </div>
              </div>
            </div>

            <div className="border border-[#E6DFD3] bg-white p-6">
              <h2 className="font-serif text-xl font-semibold text-[#1C1917]">
                2. Insured Delivery Address
              </h2>
              <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="sm:col-span-2">
                  <label className="block text-xs font-medium text-[#1C1917]/80">
                    Address Line 1 *
                  </label>
                  <input
                    type="text"
                    required
                    value={line1}
                    onChange={(e) => setLine1(e.target.value)}
                    className="mt-1 w-full border border-[#E6DFD3] px-3.5 py-2.5 text-sm outline-none focus:border-[#B8860B]"
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className="block text-xs font-medium text-[#1C1917]/80">
                    Landmark / Apartment (Optional)
                  </label>
                  <input
                    type="text"
                    value={line2}
                    onChange={(e) => setLine2(e.target.value)}
                    className="mt-1 w-full border border-[#E6DFD3] px-3.5 py-2.5 text-sm outline-none focus:border-[#B8860B]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-[#1C1917]/80">
                    City *
                  </label>
                  <input
                    type="text"
                    required
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    className="mt-1 w-full border border-[#E6DFD3] px-3.5 py-2.5 text-sm outline-none focus:border-[#B8860B]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-[#1C1917]/80">
                    State *
                  </label>
                  <input
                    type="text"
                    required
                    value={state}
                    onChange={(e) => setState(e.target.value)}
                    className="mt-1 w-full border border-[#E6DFD3] px-3.5 py-2.5 text-sm outline-none focus:border-[#B8860B]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-[#1C1917]/80">
                    6-Digit Pincode *
                  </label>
                  <input
                    type="text"
                    required
                    maxLength={6}
                    value={pincode}
                    onChange={(e) => setPincode(e.target.value)}
                    className="mt-1 w-full border border-[#E6DFD3] px-3.5 py-2.5 text-sm outline-none focus:border-[#B8860B]"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Order Summary */}
          <div className="h-fit border border-[#E6DFD3] bg-white p-6 lg:col-span-5">
            <h2 className="font-serif text-2xl font-semibold text-[#1C1917]">
              Order Review
            </h2>
            <ul className="mt-4 divide-y divide-[#F3EFE8]">
              {items.map((item) => (
                <li key={item.variantId} className="flex justify-between py-3 text-xs">
                  <div>
                    <p className="font-semibold text-[#1C1917]">
                      {item.title} × {item.quantity}
                    </p>
                    <p className="text-[#1C1917]/60">
                      {item.purity} • {item.size} • {item.netWeightGrams}g
                    </p>
                  </div>
                  <span className="font-semibold text-[#1C1917]">
                    {formatINR(item.unitPrice * item.quantity)}
                  </span>
                </li>
              ))}
            </ul>

            <div className="mt-4 space-y-2 border-t border-[#E6DFD3] pt-4 text-sm">
              <div className="flex justify-between text-[#1C1917]/75">
                <span>Subtotal</span>
                <span>{formatINR(subtotal)}</span>
              </div>
              <div className="flex justify-between text-[#1C1917]/75">
                <span>GST (3%)</span>
                <span>{formatINR(gstAmount)}</span>
              </div>
              <div className="flex justify-between text-[#064E3B]">
                <span>Insured Transit</span>
                <span className="font-semibold">Complimentary</span>
              </div>
              <div className="flex justify-between border-t border-[#E6DFD3] pt-3 font-semibold text-[#1C1917]">
                <span>Total Payable</span>
                <span className="font-serif text-2xl">{formatINR(totalAmount)}</span>
              </div>
            </div>

            <button
              type="submit"
              disabled={submitting || items.length === 0}
              className="mt-6 flex w-full items-center justify-center gap-2 bg-[#1C1917] py-4 text-xs font-semibold uppercase tracking-[0.18em] text-[#FAF8F5] transition hover:bg-[#B8860B] disabled:opacity-50"
            >
              <ShieldCheck className="h-4 w-4" />
              {submitting ? "Creating Insured Order..." : "Pay Securely via Razorpay"}
            </button>
            <p className="mt-3 text-center text-[11px] text-[#1C1917]/55">
              Supports UPI, Credit/Debit Cards, Netbanking &amp; No-Cost EMI
            </p>
          </div>
        </form>
      </div>
    </>
  );
}
