"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Menu, ShoppingBag, User, X } from "lucide-react";
import { BrandLogo } from "@/components/BrandLogo";
import { useCart } from "@/context/CartContext";
import { formatINR } from "@/lib/format";
import type { MetalRate } from "@/types/jewellery";

export function Navbar({ rates }: { rates: MetalRate[] }) {
  const { totalItems, openDrawer, openConsultation } = useCart();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const gold22 = rates.find((r) => r.metal_key === "gold_22k")?.rate_per_gram ?? 7200;

  const navLinks = [
    { href: "/collections/all", label: "Collections" },
    { href: "/collections/gold", label: "Gold" },
    { href: "/collections/diamond", label: "Diamonds" },
    { href: "/collections/bridal", label: "Bridal" },
  ];

  return (
    <header className="sticky top-0 z-40 border-b border-[#E8E1D5]/70 bg-[#FAF8F5]/92 backdrop-blur-xl">
      {/* Subtle Single-Line Announcement */}
      <div className="bg-[#16120F] px-4 py-1.5 text-center text-[10px] font-medium uppercase tracking-[0.22em] text-[#FAF8F5]/80 tabular-nums">
        <span>22K Gold {formatINR(gold22)}/g</span>
        <span className="mx-3 text-[#D4AF37]/50">•</span>
        <span className="hidden sm:inline">BIS 916 HUID Hallmarked</span>
        <span className="mx-3 hidden text-[#D4AF37]/50 sm:inline">•</span>
        <span>Insured Delivery Across India</span>
      </div>

      {/* Main Navigation */}
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-6 px-4 py-4 sm:px-6 lg:px-8">
        <div className="flex shrink-0 items-center gap-3">
          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="rounded-full p-2 text-[#1C1917] transition hover:bg-[#F3EFE8] lg:hidden"
            aria-label="Toggle navigation"
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>

          <Link href="/" className="flex items-center">
            <BrandLogo variant="light" />
          </Link>
        </div>

        <nav className="hidden items-center gap-10 lg:flex">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="relative whitespace-nowrap py-1 text-xs font-medium uppercase tracking-[0.18em] text-[#1C1917]/75 transition hover:text-[#1C1917] after:absolute after:bottom-0 after:left-0 after:h-[1px] after:w-0 after:bg-[#B8860B] after:transition-all after:duration-300 hover:after:w-full"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="flex shrink-0 items-center gap-2 sm:gap-4">
          <button
            type="button"
            onClick={openConsultation}
            className="hidden whitespace-nowrap text-xs font-medium uppercase tracking-[0.16em] text-[#1C1917]/80 transition hover:text-[#B8860B] sm:inline-block"
          >
            Book Visit
          </button>

          <Link
            href="/account"
            className="rounded-full p-2 text-[#1C1917]/75 transition hover:bg-[#F3EFE8] hover:text-[#1C1917]"
            aria-label="Customer Account"
          >
            <User className="h-4.5 w-4.5" />
          </Link>

          <button
            type="button"
            onClick={openDrawer}
            className="relative flex items-center gap-2 rounded-full bg-[#1C1917] px-4 py-2 text-xs font-medium text-[#FAF8F5] transition hover:bg-[#B8860B]"
            aria-label="Open Jewellery Bag"
          >
            <ShoppingBag className="h-3.5 w-3.5" />
            <span>{totalItems}</span>
          </button>
        </div>
      </div>

      {/* Mobile Nav Drawer */}
      {mobileMenuOpen && (
        <div className="border-t border-[#E8E1D5] bg-[#FAF8F5] px-4 py-5 lg:hidden">
          <div className="flex flex-col space-y-3.5">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="text-xs font-medium uppercase tracking-[0.18em] text-[#1C1917]"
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
              className="pt-2 text-left text-xs font-medium uppercase tracking-[0.18em] text-[#B8860B]"
            >
              Book Visit
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
