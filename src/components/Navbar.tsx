"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Menu, ShieldCheck, ShoppingBag, User, Video, X } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { formatINR } from "@/lib/format";
import type { MetalRate } from "@/types/jewellery";

export function Navbar({ rates }: { rates: MetalRate[] }) {
  const { totalItems, openDrawer, openConsultation } = useCart();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const gold24 = rates.find((r) => r.metal_key === "gold_24k")?.rate_per_gram ?? 7850;
  const gold22 = rates.find((r) => r.metal_key === "gold_22k")?.rate_per_gram ?? 7200;
  const gold18 = rates.find((r) => r.metal_key === "gold_18k")?.rate_per_gram ?? 5890;
  const silver = rates.find((r) => r.metal_key === "silver_999")?.rate_per_gram ?? 96;

  const navLinks = [
    { href: "/collections/all", label: "Collections" },
    { href: "/collections/gold", label: "Gold" },
    { href: "/collections/diamond", label: "Diamonds" },
    { href: "/collections/bridal", label: "Bridal" },
  ];

  return (
    <header className="sticky top-0 z-40 border-b border-[#E6DFD3] bg-[#FAF8F5]/95 backdrop-blur-md">
      {/* Live Bullion Rate & Trust Bar */}
      <div className="bg-[#1C1917] px-4 py-1.5 text-[11px] text-[#FAF8F5]/90">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2 font-medium tracking-wide">
            <ShieldCheck className="h-3.5 w-3.5 text-[#D4AF37]" />
            <span>
              Surat Live Rate: 24K {formatINR(gold24)}/g • 22K {formatINR(gold22)}/g • 18K{" "}
              {formatINR(gold18)}/g • Silver {formatINR(silver)}/g
            </span>
          </div>
          <div className="hidden items-center gap-4 text-[10px] uppercase tracking-[0.16em] text-[#D4AF37] md:flex">
            <span>BIS 916 HUID Hallmarked</span>
            <span>•</span>
            <span>100% Insured Vault Transit</span>
          </div>
        </div>
      </div>

      {/* Main Navigation */}
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-6 px-4 py-3.5 sm:px-6 lg:px-8">
        <div className="flex shrink-0 items-center gap-3">
          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="rounded p-1.5 text-[#1C1917] lg:hidden"
            aria-label="Toggle navigation"
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>

          <Link href="/" className="group flex flex-col">
            <span className="font-serif text-xl font-semibold tracking-[0.08em] text-[#1C1917] sm:text-2xl">
              PATEL&apos;S
            </span>
            <span className="text-[9px] font-semibold uppercase tracking-[0.28em] text-[#B8860B]">
              Surat • Est. 1968
            </span>
          </Link>
        </div>

        <nav className="hidden items-center gap-8 xl:gap-10 lg:flex">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="whitespace-nowrap text-xs font-medium uppercase tracking-[0.16em] text-[#1C1917]/80 transition hover:text-[#B8860B]"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="flex shrink-0 items-center gap-2 sm:gap-3">
          <button
            type="button"
            onClick={openConsultation}
            className="hidden items-center gap-1.5 whitespace-nowrap border border-[#B8860B]/50 px-3 py-2 text-[11px] font-semibold uppercase tracking-wider text-[#1C1917] transition hover:border-[#B8860B] hover:bg-[#B8860B]/10 sm:inline-flex"
          >
            <Video className="h-3.5 w-3.5 text-[#B8860B]" />
            Book Visit
          </button>

          <Link
            href="/account"
            className="rounded-full p-2 text-[#1C1917]/80 transition hover:bg-[#F3EFE8] hover:text-[#B8860B]"
            aria-label="Customer Account"
            title="Customer Account"
          >
            <User className="h-5 w-5" />
          </Link>

          <button
            type="button"
            onClick={openDrawer}
            className="relative flex items-center gap-1.5 rounded-full bg-[#1C1917] px-3.5 py-2 text-xs font-semibold text-[#FAF8F5] transition hover:bg-[#B8860B]"
            aria-label="Open Jewellery Bag"
          >
            <ShoppingBag className="h-4 w-4" />
            <span className="hidden sm:inline">Bag</span>
            <span className="ml-0.5 inline-flex h-4 min-w-4 items-center justify-center rounded-full bg-[#D4AF37] px-1 text-[10px] font-bold text-[#1C1917]">
              {totalItems}
            </span>
          </button>
        </div>
      </div>

      {/* Mobile Nav Drawer */}
      {mobileMenuOpen && (
        <div className="border-t border-[#E6DFD3] bg-[#FAF8F5] px-4 py-4 lg:hidden">
          <div className="flex flex-col space-y-3">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="text-xs font-semibold uppercase tracking-[0.16em] text-[#1C1917]"
              >
                {link.label}
              </Link>
            ))}
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                openConsultation();
              }}
              className="flex items-center gap-2 pt-2 text-left text-xs font-semibold uppercase tracking-[0.16em] text-[#B8860B]"
            >
              <Video className="h-4 w-4" />
              Book Video Call / Surat Visit
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
