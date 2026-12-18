"use client";

import React, { useState } from "react";
import { Calendar, CheckCircle2, MapPin, Video, X } from "lucide-react";
import { useCart } from "@/context/CartContext";

export function VideoCallModal() {
  const { isConsultationOpen, closeConsultation } = useCart();
  const [mode, setMode] = useState<"video" | "showroom">("video");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [date, setDate] = useState("");
  const [submitted, setSubmitted] = useState(false);

  if (!isConsultationOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const resetAndClose = () => {
    setSubmitted(false);
    setName("");
    setPhone("");
    setDate("");
    closeConsultation();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 p-4 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-label="Book a Video Call or Surat Showroom Visit"
    >
      <div className="relative w-full max-w-lg border border-[#E6DFD3] bg-[#FAF8F5] p-6 shadow-2xl sm:p-8">
        <button
          type="button"
          onClick={resetAndClose}
          className="absolute right-4 top-4 rounded-full p-2 text-[#1C1917]/70 hover:bg-[#F3EFE8] hover:text-[#1C1917]"
          aria-label="Close modal"
        >
          <X className="h-5 w-5" />
        </button>

        {submitted ? (
          <div className="py-6 text-center">
            <CheckCircle2 className="mx-auto mb-3 h-12 w-12 text-[#064E3B]" />
            <h3 className="font-serif text-2xl font-semibold text-[#1C1917]">
              Private Appointment Requested
            </h3>
            <p className="mt-2 text-sm text-[#1C1917]/75">
              Thank you, {name}. Our senior gemologist at Gunvantlal &amp; Sons,
              Ghod Dod Road, Surat will reach out on {phone} to confirm your{" "}
              {mode === "video" ? "WhatsApp Video Call" : "Showroom Visit"}.
            </p>
            <button
              type="button"
              onClick={resetAndClose}
              className="mt-6 bg-[#1C1917] px-6 py-3 text-xs font-semibold uppercase tracking-widest text-[#FAF8F5] hover:bg-[#B8860B] transition-colors"
            >
              Return to Storefront
            </button>
          </div>
        ) : (
          <>
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#B8860B]">
              Personal Jewellery Concierge
            </p>
            <h3 className="mt-1 font-serif text-2xl font-semibold text-[#1C1917]">
              Book a Video Call or Surat Showroom Visit
            </h3>
            <p className="mt-1 text-sm text-[#1C1917]/70">
              Inspect diamonds under 10x loupe live on video or visit our
              flagship salon on Ghod Dod Road, Surat.
            </p>

            <div className="mt-5 grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => setMode("video")}
                className={`flex items-center justify-center gap-2 border px-3 py-3 text-xs font-semibold uppercase tracking-wider transition ${
                  mode === "video"
                    ? "border-[#B8860B] bg-[#B8860B]/10 text-[#1C1917]"
                    : "border-[#E6DFD3] bg-white text-[#1C1917]/70"
                }`}
              >
                <Video className="h-4 w-4 text-[#B8860B]" />
                Live Video Call
              </button>
              <button
                type="button"
                onClick={() => setMode("showroom")}
                className={`flex items-center justify-center gap-2 border px-3 py-3 text-xs font-semibold uppercase tracking-wider transition ${
                  mode === "showroom"
                    ? "border-[#B8860B] bg-[#B8860B]/10 text-[#1C1917]"
                    : "border-[#E6DFD3] bg-white text-[#1C1917]/70"
                }`}
              >
                <MapPin className="h-4 w-4 text-[#B8860B]" />
                Surat Showroom
              </button>
            </div>

            <form onSubmit={handleSubmit} className="mt-5 space-y-4">
              <div>
                <label className="block text-xs font-medium uppercase tracking-wider text-[#1C1917]/80">
                  Full Name
                </label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g., Meera Desai"
                  className="mt-1 w-full border border-[#E6DFD3] bg-white px-3.5 py-2.5 text-sm outline-none focus:border-[#B8860B]"
                />
              </div>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="block text-xs font-medium uppercase tracking-wider text-[#1C1917]/80">
                    WhatsApp / Phone
                  </label>
                  <input
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+91 98250 12345"
                    className="mt-1 w-full border border-[#E6DFD3] bg-white px-3.5 py-2.5 text-sm outline-none focus:border-[#B8860B]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium uppercase tracking-wider text-[#1C1917]/80">
                    Preferred Date
                  </label>
                  <div className="relative mt-1">
                    <input
                      type="date"
                      required
                      value={date}
                      onChange={(e) => setDate(e.target.value)}
                      className="w-full border border-[#E6DFD3] bg-white px-3.5 py-2.5 text-sm outline-none focus:border-[#B8860B]"
                    />
                    <Calendar className="pointer-events-none absolute right-3 top-3 h-4 w-4 text-[#1C1917]/40" />
                  </div>
                </div>
              </div>
              <button
                type="submit"
                className="w-full bg-[#1C1917] py-3.5 text-xs font-semibold uppercase tracking-[0.18em] text-[#FAF8F5] transition hover:bg-[#B8860B]"
              >
                Confirm Appointment
              </button>
            </form>
          </>
        )}
      </div>
    </div>
  );
}
