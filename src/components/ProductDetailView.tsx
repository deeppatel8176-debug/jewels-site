"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import {
  Award,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  MessageCircle,
  Play,
  Ruler,
  ShieldCheck,
  ShoppingBag,
  Truck,
  Video,
  X,
  ZoomIn,
} from "lucide-react";
import { useCart } from "@/context/CartContext";
import { checkInsuredDelivery, formatINR } from "@/lib/format";
import { calculatePriceBreakup } from "@/lib/pricing";
import type { MetalRate, Product } from "@/types/jewellery";

export function ProductDetailView({
  product,
  rates,
}: {
  product: Product;
  rates: MetalRate[];
}) {
  const { addItem, openConsultation } = useCart();

  const [selectedVariantId, setSelectedVariantId] = useState(
    product.variants[0]?.id ?? ""
  );
  const [activeMediaIdx, setActiveMediaIdx] = useState(0);
  const [zoomed, setZoomed] = useState(false);
  const [show360Preview, setShow360Preview] = useState(false);
  const [breakupOpen, setBreakupOpen] = useState(true);
  const [sizeGuideOpen, setSizeGuideOpen] = useState(false);

  const [pincode, setPincode] = useState("");
  const [pincodeResult, setPincodeResult] = useState<ReturnType<
    typeof checkInsuredDelivery
  > | null>(null);

  const selectedVariant = useMemo(
    () =>
      product.variants.find((v) => v.id === selectedVariantId) ??
      product.variants[0] ??
      null,
    [product.variants, selectedVariantId]
  );

  const breakup = useMemo(
    () => calculatePriceBreakup(product, rates, selectedVariant),
    [product, rates, selectedVariant]
  );

  const primaryImage =
    product.media[activeMediaIdx]?.url ??
    product.media[0]?.url ??
    "/images/jewel-necklace.jpg";

  const whatsappNumber =
    process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? "919825012345";
  const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
    `Namaste Gunvantlal & Sons, I am interested in "${product.title}" (${product.purity}, ${formatINR(breakup.totalPrice)}). Please share live photos / certification details.`
  )}`;

  const handleAddToBag = () => {
    addItem({
      productId: product.id,
      variantId: selectedVariant?.id ?? product.id,
      slug: product.slug,
      title: product.title,
      sku: selectedVariant?.sku ?? product.slug.toUpperCase(),
      size: selectedVariant?.size ?? "Standard",
      metalColor: selectedVariant?.metal_color ?? "Yellow",
      purity: product.purity,
      netWeightGrams: product.net_weight_grams,
      huidCode: product.huid_code,
      certificateLab: product.certificate_lab,
      imageUrl: product.media[0]?.url ?? "/images/jewel-necklace.jpg",
      isMadeToOrder: product.is_made_to_order,
      leadTimeDays: product.lead_time_days,
      quantity: 1,
      unitPrice: breakup.totalPrice,
      breakup,
    });
  };

  const handlePincodeCheck = (e: React.FormEvent) => {
    e.preventDefault();
    setPincodeResult(checkInsuredDelivery(pincode));
  };

  return (
    <div className="mx-auto max-w-7xl px-4 pb-28 pt-8 sm:px-6 lg:px-8 lg:pb-16">
      {/* Breadcrumb */}
      <nav className="mb-6 flex items-center gap-2 text-xs text-[#1C1917]/60">
        <Link href="/" className="hover:text-[#B8860B]">
          Home
        </Link>
        <span>/</span>
        <Link
          href={`/collections/${product.category_slug ?? "all"}`}
          className="hover:text-[#B8860B]"
        >
          {product.category_name ?? "Collections"}
        </Link>
        <span>/</span>
        <span className="text-[#1C1917]">{product.title}</span>
      </nav>

      <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
        {/* Left: High-Res Gallery + 360/Video Preview */}
        <div className="lg:col-span-6">
          <div className="relative aspect-square overflow-hidden rounded-2xl border border-[#E8E1D5] bg-[#F7F4EE] shadow-luxury">
            {show360Preview ? (
              <div className="flex h-full flex-col items-center justify-center bg-[#1C1917] p-8 text-center text-[#FAF8F5]">
                <div className="h-48 w-48 animate-spin [animation-duration:12s]">
                  <img
                    src={primaryImage}
                    alt={`${product.title} 360 view`}
                    className="h-full w-full rounded-full object-cover"
                  />
                </div>
                <p className="mt-5 font-serif text-xl text-[#D4AF37]">
                  360° Studio Inspection Mode
                </p>
                <p className="mt-1 text-xs text-[#FAF8F5]/70">
                  Request a live 10x loupe WhatsApp video for exact diamond &amp; hallmark inspection.
                </p>
                <button
                  type="button"
                  onClick={() => setShow360Preview(false)}
                  className="mt-4 border border-[#D4AF37] px-4 py-2 text-xs uppercase tracking-wider text-[#D4AF37]"
                >
                  Back to High-Res Gallery
                </button>
              </div>
            ) : (
              <img
                src={primaryImage}
                alt={product.title}
                onClick={() => setZoomed(!zoomed)}
                className={`h-full w-full cursor-zoom-in object-cover transition duration-500 ${
                  zoomed ? "scale-150 cursor-zoom-out" : "scale-100"
                }`}
              />
            )}

            <div className="absolute right-3 top-3 flex gap-2">
              <button
                type="button"
                onClick={() => {
                  setShow360Preview(false);
                  setZoomed(!zoomed);
                }}
                className="flex items-center gap-1 bg-white/90 px-3 py-1.5 text-[11px] font-semibold uppercase tracking-wider text-[#1C1917] shadow-xs hover:bg-white"
              >
                <ZoomIn className="h-3.5 w-3.5 text-[#B8860B]" />
                {zoomed ? "Reset" : "Zoom"}
              </button>
              <button
                type="button"
                onClick={() => setShow360Preview(!show360Preview)}
                className="flex items-center gap-1 bg-[#1C1917]/90 px-3 py-1.5 text-[11px] font-semibold uppercase tracking-wider text-[#FAF8F5] hover:bg-[#B8860B]"
              >
                <Play className="h-3.5 w-3.5" />
                360° / Video
              </button>
            </div>
          </div>

          {/* Thumbnails */}
          {product.media.length > 1 && (
            <div className="mt-3 flex gap-3">
              {product.media.map((m, idx) => (
                <button
                  key={m.id}
                  type="button"
                  onClick={() => {
                    setShow360Preview(false);
                    setActiveMediaIdx(idx);
                  }}
                  className={`h-20 w-20 overflow-hidden border bg-white ${
                    activeMediaIdx === idx
                      ? "border-[#B8860B] ring-1 ring-[#B8860B]"
                      : "border-[#E6DFD3]"
                  }`}
                >
                  <img
                    src={m.url}
                    alt={`${product.title} view ${idx + 1}`}
                    className="h-full w-full object-cover"
                  />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Right: Specs, Variants, Price Breakup, Actions */}
        <div className="lg:col-span-6">
          <div className="flex flex-wrap items-center gap-2">
            {product.certificate_lab && (
              <span className="inline-flex items-center gap-1 bg-[#064E3B] px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wider text-white">
                <ShieldCheck className="h-3.5 w-3.5" />
                {product.certificate_lab} Certified
              </span>
            )}
            {product.huid_code && (
              <span className="border border-[#064E3B]/30 bg-[#064E3B]/5 px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wider text-[#064E3B]">
                BIS HUID: {product.huid_code}
              </span>
            )}
            <span className="border border-[#E6DFD3] bg-white px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wider text-[#1C1917]">
              {product.purity} {product.metal_type}
            </span>
          </div>

          <h1 className="mt-3 font-serif text-3xl font-semibold leading-tight text-[#1C1917] sm:text-4xl">
            {product.title}
          </h1>

          <div className="mt-4 flex items-baseline gap-3">
            <span className="font-serif text-3xl font-semibold text-[#1C1917]">
              {formatINR(breakup.totalPrice)}
            </span>
            <span className="text-xs text-[#1C1917]/65">
              (Incl. 3% GST • Live Surat Rate)
            </span>
          </div>

          <p className="mt-4 text-sm leading-relaxed text-[#1C1917]/75">
            {product.description}
          </p>

          {/* Key Specs Grid */}
          <div className="mt-6 grid grid-cols-2 gap-3 border-y border-[#E6DFD3] py-4 text-xs sm:grid-cols-4">
            <div>
              <span className="text-[#1C1917]/55">Net Weight</span>
              <p className="mt-0.5 font-semibold text-[#1C1917]">
                {product.net_weight_grams} g
              </p>
            </div>
            <div>
              <span className="text-[#1C1917]/55">Gross Weight</span>
              <p className="mt-0.5 font-semibold text-[#1C1917]">
                {product.gross_weight_grams} g
              </p>
            </div>
            <div>
              <span className="text-[#1C1917]/55">Diamond Carat</span>
              <p className="mt-0.5 font-semibold text-[#1C1917]">
                {product.diamond_carat > 0 ? `${product.diamond_carat} ct` : "N/A"}
              </p>
            </div>
            <div>
              <span className="text-[#1C1917]/55">Dispatch</span>
              <p className="mt-0.5 font-semibold text-[#064E3B]">
                {product.is_made_to_order
                  ? `${product.lead_time_days} Days`
                  : "Ready to Ship"}
              </p>
            </div>
          </div>

          {/* Variant / Size & Metal Color Selector */}
          {product.variants.length > 0 && (
            <div className="mt-6">
              <div className="flex items-center justify-between">
                <label className="text-xs font-semibold uppercase tracking-wider text-[#1C1917]">
                  Select Size &amp; Metal Tone
                </label>
                <button
                  type="button"
                  onClick={() => setSizeGuideOpen(true)}
                  className="inline-flex items-center gap-1 text-xs font-medium text-[#B8860B] hover:underline"
                >
                  <Ruler className="h-3.5 w-3.5" />
                  Size Guide
                </button>
              </div>
              <div className="mt-2.5 flex flex-wrap gap-2.5">
                {product.variants.map((variant) => {
                  const active = variant.id === selectedVariant?.id;
                  return (
                    <button
                      key={variant.id}
                      type="button"
                      onClick={() => setSelectedVariantId(variant.id)}
                      className={`border px-3.5 py-2 text-xs font-medium transition ${
                        active
                          ? "border-[#B8860B] bg-[#B8860B]/10 text-[#1C1917]"
                          : "border-[#E6DFD3] bg-white text-[#1C1917]/75 hover:border-[#1C1917]"
                      }`}
                    >
                      {variant.size} • {variant.metal_color}
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* Primary CTAs */}
          <div className="mt-7 space-y-3">
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <button
                type="button"
                onClick={handleAddToBag}
                className="flex items-center justify-center gap-2 rounded-full bg-[#1C1917] py-4 text-xs font-semibold uppercase tracking-[0.18em] text-[#FAF8F5] shadow-sm transition hover:bg-[#B8860B]"
              >
                <ShoppingBag className="h-4 w-4" />
                Add to Bag
              </button>
              <button
                type="button"
                onClick={openConsultation}
                className="flex items-center justify-center gap-2 rounded-full border border-[#1C1917] bg-white py-4 text-xs font-semibold uppercase tracking-[0.15em] text-[#1C1917] transition hover:bg-[#F3EFE8]"
              >
                <Video className="h-4 w-4 text-[#B8860B]" />
                Video Call / Surat Visit
              </button>
            </div>

            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex w-full items-center justify-center gap-2 rounded-full border border-[#064E3B]/35 bg-[#064E3B]/5 py-3 text-xs font-semibold uppercase tracking-[0.15em] text-[#064E3B] transition hover:bg-[#064E3B] hover:text-white"
            >
              <MessageCircle className="h-4 w-4" />
              Consult a Jewellery Expert on WhatsApp
            </a>
          </div>

          {/* Transparent Price Breakup Accordion */}
          <div className="mt-7 border border-[#E6DFD3] bg-white">
            <button
              type="button"
              onClick={() => setBreakupOpen(!breakupOpen)}
              className="flex w-full items-center justify-between px-4 py-3.5 text-left"
            >
              <span className="text-xs font-semibold uppercase tracking-[0.16em] text-[#1C1917]">
                Transparent Price Breakup
              </span>
              {breakupOpen ? (
                <ChevronUp className="h-4 w-4 text-[#B8860B]" />
              ) : (
                <ChevronDown className="h-4 w-4 text-[#B8860B]" />
              )}
            </button>
            {breakupOpen && (
              <div className="space-y-2 border-t border-[#E6DFD3] px-4 py-3.5 text-xs text-[#1C1917]/80">
                <div className="flex justify-between">
                  <span>
                    {product.purity} {product.metal_type} ({product.net_weight_grams}g ×{" "}
                    {formatINR(breakup.metalRatePerGram)}/g)
                  </span>
                  <span className="font-medium text-[#1C1917]">
                    {formatINR(breakup.metalValue)}
                  </span>
                </div>
                {breakup.stoneCharges > 0 && (
                  <div className="flex justify-between">
                    <span>
                      Diamond / Stone Charges (
                      {product.diamond_carat > 0
                        ? `${product.diamond_carat} ct`
                        : "Precious Stones"}
                      )
                    </span>
                    <span className="font-medium text-[#1C1917]">
                      {formatINR(breakup.stoneCharges)}
                    </span>
                  </div>
                )}
                <div className="flex justify-between">
                  <span>
                    Artisan Making Charges (
                    {product.making_charge_type === "percentage"
                      ? `${product.making_charge_value}%`
                      : "Flat"}
                    )
                  </span>
                  <span className="font-medium text-[#1C1917]">
                    {formatINR(breakup.makingCharges)}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span>GST (3% Jewellery Tax)</span>
                  <span className="font-medium text-[#1C1917]">
                    {formatINR(breakup.gstAmount)}
                  </span>
                </div>
                <div className="flex justify-between border-t border-[#F3EFE8] pt-2 text-sm font-semibold text-[#1C1917]">
                  <span>Total Payable</span>
                  <span>{formatINR(breakup.totalPrice)}</span>
                </div>
              </div>
            )}
          </div>

          {/* Pincode Insured Delivery Checker */}
          <div className="mt-5 border border-[#E6DFD3] bg-white p-4">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#1C1917]">
              <Truck className="h-4 w-4 text-[#B8860B]" />
              Check Insured Delivery &amp; Vault Dispatch
            </div>
            <form onSubmit={handlePincodeCheck} className="mt-3 flex gap-2">
              <input
                type="text"
                maxLength={6}
                value={pincode}
                onChange={(e) => setPincode(e.target.value)}
                placeholder="Enter 6-digit Pincode (e.g. 395007)"
                className="flex-1 border border-[#E6DFD3] px-3 py-2 text-xs outline-none focus:border-[#B8860B]"
              />
              <button
                type="submit"
                className="bg-[#1C1917] px-4 py-2 text-xs font-semibold uppercase tracking-wider text-[#FAF8F5] hover:bg-[#B8860B]"
              >
                Check
              </button>
            </form>
            {pincodeResult && (
              <div
                className={`mt-2.5 flex items-start gap-2 text-xs ${
                  pincodeResult.valid ? "text-[#064E3B]" : "text-red-700"
                }`}
              >
                <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0" />
                <div>
                  <p className="font-semibold">{pincodeResult.message}</p>
                  {pincodeResult.valid && (
                    <p className="text-[#1C1917]/70">
                      Est. Delivery: {pincodeResult.estimatedDays} •{" "}
                      {pincodeResult.courier}
                    </p>
                  )}
                </div>
              </div>
            )}
          </div>

          {/* Certification Note */}
          <div className="mt-5 flex items-center gap-3 bg-[#F3EFE8] px-4 py-3 text-xs text-[#1C1917]/80">
            <Award className="h-5 w-5 shrink-0 text-[#B8860B]" />
            <span>
              Ships with physical {product.certificate_lab ?? "BIS"} certificate,
              tamper-evident vault seal, and 100% Lifetime Exchange guarantee.
            </span>
          </div>
        </div>
      </div>

      {/* Interactive Size Guide Modal */}
      {sizeGuideOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
          role="dialog"
          aria-modal="true"
        >
          <div className="relative w-full max-w-md border border-[#E6DFD3] bg-[#FAF8F5] p-6 shadow-xl">
            <button
              type="button"
              onClick={() => setSizeGuideOpen(false)}
              className="absolute right-4 top-4 p-1 text-[#1C1917]/60 hover:text-[#1C1917]"
              aria-label="Close size guide"
            >
              <X className="h-5 w-5" />
            </button>
            <h3 className="font-serif text-2xl font-semibold text-[#1C1917]">
              Indian Ring &amp; Bangle Size Guide
            </h3>
            <p className="mt-1 text-xs text-[#1C1917]/70">
              Measure the inner diameter of an existing ring or bangle in millimetres.
            </p>
            <div className="mt-4 grid grid-cols-2 gap-4 text-xs">
              <div className="border border-[#E6DFD3] bg-white p-3">
                <p className="font-semibold text-[#B8860B]">Indian Ring Sizes</p>
                <ul className="mt-2 space-y-1 text-[#1C1917]/80">
                  <li>Size 10 — 15.9 mm</li>
                  <li>Size 12 — 16.5 mm</li>
                  <li>Size 14 — 17.2 mm</li>
                  <li>Size 16 — 17.8 mm</li>
                  <li>Size 18 — 18.5 mm</li>
                </ul>
              </div>
              <div className="border border-[#E6DFD3] bg-white p-3">
                <p className="font-semibold text-[#B8860B]">Indian Bangle Sizes</p>
                <ul className="mt-2 space-y-1 text-[#1C1917]/80">
                  <li>2.2 (XS) — 54.0 mm</li>
                  <li>2.4 (S/M) — 57.2 mm</li>
                  <li>2.6 (M/L) — 60.3 mm</li>
                  <li>2.8 (XL) — 63.5 mm</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Sticky Mobile Bottom Bar */}
      <div className="fixed inset-x-0 bottom-0 z-30 flex items-center justify-between gap-2 border-t border-[#E6DFD3] bg-[#FAF8F5]/95 px-4 py-3 backdrop-blur-md lg:hidden">
        <div>
          <p className="text-[10px] uppercase tracking-wider text-[#1C1917]/60">
            Total Incl. GST
          </p>
          <p className="font-serif text-lg font-semibold text-[#1C1917]">
            {formatINR(breakup.totalPrice)}
          </p>
        </div>
        <div className="flex items-center gap-2">
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center border border-[#064E3B] bg-white p-3 text-[#064E3B]"
            aria-label="WhatsApp Inquiry"
          >
            <MessageCircle className="h-4 w-4" />
          </a>
          <button
            type="button"
            onClick={handleAddToBag}
            className="flex items-center gap-1.5 bg-[#1C1917] px-5 py-3 text-xs font-semibold uppercase tracking-wider text-[#FAF8F5]"
          >
            <ShoppingBag className="h-4 w-4" />
            Add to Bag
          </button>
        </div>
      </div>
    </div>
  );
}
