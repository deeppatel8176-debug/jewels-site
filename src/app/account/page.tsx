"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { FileText, LogOut, Package, ShieldCheck, Truck } from "lucide-react";
import { createClient, isSupabaseConfigured } from "@/lib/supabase/client";
import { formatINR } from "@/lib/format";
import type { OrderRecord } from "@/types/jewellery";

const DEMO_ORDERS: OrderRecord[] = [
  {
    id: "demo-ord-1",
    order_number: "GS-2026-8412",
    customer_name: "Meera Desai",
    customer_email: "meera.desai@example.com",
    customer_phone: "+91 98250 11223",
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
    fulfillment_status: "dispatched",
    tracking_number: "SQL-SRT-9948201",
    courier_partner: "Sequel Logistics Insured Vault",
    certificate_pdf_url: "/policies/lifetime-exchange",
    created_at: "2026-12-10T11:30:00Z",
  },
];

export default function AccountPage() {
  const configured = isSupabaseConfigured();
  const [email, setEmail] = useState("");
  const [otpSent, setOtpSent] = useState(false);
  const [userEmail, setUserEmail] = useState<string | null>(null);
  const [orders, setOrders] = useState<OrderRecord[]>([]);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState<string | null>(null);

  useEffect(() => {
    async function loadSession() {
      if (!configured) {
        setUserEmail("patron-preview@gunvantlalandsons.in");
        setOrders(DEMO_ORDERS);
        setLoading(false);
        return;
      }

      const supabase = createClient();
      if (!supabase) {
        setLoading(false);
        return;
      }

      const {
        data: { user },
      } = await supabase.auth.getUser();

      if (user?.email) {
        setUserEmail(user.email);
        const { data } = await supabase
          .from("orders")
          .select("*")
          .order("created_at", { ascending: false });
        setOrders((data as OrderRecord[]) ?? []);
      }
      setLoading(false);
    }

    loadSession();
  }, [configured]);

  const handleSendOtp = async (e: React.FormEvent) => {
    e.preventDefault();
    setMessage(null);
    const supabase = createClient();
    if (!supabase) return;

    const { error } = await supabase.auth.signInWithOtp({
      email,
      options: {
        emailRedirectTo: `${window.location.origin}/account`,
      },
    });

    if (error) {
      setMessage(error.message);
    } else {
      setOtpSent(true);
      setMessage("We have sent a secure sign-in link to your email.");
    }
  };

  const handleSignOut = async () => {
    const supabase = createClient();
    if (supabase) {
      await supabase.auth.signOut();
    }
    setUserEmail(null);
    setOrders([]);
  };

  if (loading) {
    return (
      <div className="mx-auto max-w-5xl px-4 py-16 text-sm text-[#1C1917]/60">
        Loading your patron vault...
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#E6DFD3] pb-6">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#B8860B]">
            Patron Account
          </p>
          <h1 className="mt-1 font-serif text-3xl font-semibold text-[#1C1917]">
            Orders, Certificates &amp; Insured Tracking
          </h1>
        </div>
        {userEmail && (
          <div className="flex items-center gap-3">
            <span className="text-xs text-[#1C1917]/70">{userEmail}</span>
            {configured && (
              <button
                type="button"
                onClick={handleSignOut}
                className="inline-flex items-center gap-1.5 border border-[#E6DFD3] bg-white px-3 py-1.5 text-xs font-semibold hover:border-[#1C1917]"
              >
                <LogOut className="h-3.5 w-3.5" />
                Sign Out
              </button>
            )}
          </div>
        )}
      </div>

      {!userEmail ? (
        <div className="mx-auto mt-10 max-w-md border border-[#E6DFD3] bg-white p-8">
          <h2 className="font-serif text-2xl font-semibold text-[#1C1917]">
            Sign In via Email OTP
          </h2>
          <p className="mt-1 text-xs text-[#1C1917]/70">
            Access your tax invoices, BIS/IGI/GIA certificates, and live insured
            shipment tracking.
          </p>

          <form onSubmit={handleSendOtp} className="mt-5 space-y-4">
            <div>
              <label className="block text-xs font-medium text-[#1C1917]/80">
                Registered Email
              </label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="mt-1 w-full border border-[#E6DFD3] px-3.5 py-2.5 text-sm outline-none focus:border-[#B8860B]"
              />
            </div>
            <button
              type="submit"
              disabled={otpSent}
              className="w-full bg-[#1C1917] py-3 text-xs font-semibold uppercase tracking-widest text-[#FAF8F5] hover:bg-[#B8860B]"
            >
              {otpSent ? "Sign-In Link Sent" : "Send Magic Link / OTP"}
            </button>
          </form>
          {message && (
            <p className="mt-4 text-xs text-[#064E3B]">{message}</p>
          )}
        </div>
      ) : (
        <div className="mt-8 space-y-5">
          {!configured && (
            <div className="border border-[#B8860B]/40 bg-[#B8860B]/10 p-3.5 text-xs text-[#1C1917]">
              Showing sample patron order history (Supabase env keys not configured yet).
            </div>
          )}

          {orders.length === 0 ? (
            <div className="border border-[#E6DFD3] bg-white p-10 text-center">
              <Package className="mx-auto mb-3 h-9 w-9 text-[#B8860B]/60" />
              <p className="font-serif text-xl text-[#1C1917]">
                No orders placed yet
              </p>
              <Link
                href="/collections/all"
                className="mt-4 inline-block bg-[#1C1917] px-6 py-2.5 text-xs font-semibold uppercase tracking-widest text-[#FAF8F5]"
              >
                Explore Collections
              </Link>
            </div>
          ) : (
            orders.map((ord) => (
              <div
                key={ord.id}
                className="border border-[#E6DFD3] bg-white p-6"
              >
                <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#F3EFE8] pb-4">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-[#B8860B]">
                      Order #{ord.order_number}
                    </p>
                    <p className="mt-0.5 text-xs text-[#1C1917]/60">
                      Placed on{" "}
                      {new Date(ord.created_at).toLocaleDateString("en-IN", {
                        day: "numeric",
                        month: "short",
                        year: "numeric",
                      })}
                    </p>
                  </div>
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="bg-[#064E3B]/10 px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wider text-[#064E3B]">
                      Payment: {ord.payment_status}
                    </span>
                    <span className="bg-[#B8860B]/15 px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wider text-[#1C1917]">
                      Status: {ord.fulfillment_status}
                    </span>
                  </div>
                </div>

                <div className="mt-4 grid grid-cols-1 gap-4 text-xs sm:grid-cols-3">
                  <div>
                    <p className="text-[#1C1917]/55">Total Paid (Incl. GST)</p>
                    <p className="mt-1 font-serif text-xl font-semibold text-[#1C1917]">
                      {formatINR(ord.total_amount)}
                    </p>
                  </div>
                  <div>
                    <p className="flex items-center gap-1 text-[#1C1917]/55">
                      <Truck className="h-3.5 w-3.5 text-[#B8860B]" />
                      Insured Courier &amp; Tracking
                    </p>
                    <p className="mt-1 font-semibold text-[#1C1917]">
                      {ord.courier_partner ?? "Sequel Logistics"}
                    </p>
                    <p className="text-[#1C1917]/70">
                      {ord.tracking_number ?? "Awaiting Hallmarking & Dispatch"}
                    </p>
                  </div>
                  <div className="flex items-center gap-2 sm:justify-end">
                    <Link
                      href={ord.certificate_pdf_url ?? "/policies/lifetime-exchange"}
                      className="inline-flex items-center gap-1.5 border border-[#E6DFD3] px-3.5 py-2 text-xs font-semibold text-[#1C1917] hover:border-[#B8860B]"
                    >
                      <FileText className="h-3.5 w-3.5 text-[#B8860B]" />
                      Certificate &amp; Invoice
                    </Link>
                    <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#064E3B]">
                      <ShieldCheck className="h-4 w-4" />
                      Insured
                    </span>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      )}
    </div>
  );
}
