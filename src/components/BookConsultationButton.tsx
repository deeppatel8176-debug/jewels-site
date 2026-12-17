"use client";

import { Video } from "lucide-react";
import { useCart } from "@/context/CartContext";

export function BookConsultationButton({
  variant = "light",
}: {
  variant?: "light" | "dark";
}) {
  const { openConsultation } = useCart();

  return (
    <button
      type="button"
      onClick={openConsultation}
      className={`inline-flex items-center gap-2 border px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] transition ${
        variant === "dark"
          ? "border-[#FAF8F5]/40 text-[#FAF8F5] hover:border-[#D4AF37] hover:text-[#D4AF37]"
          : "border-[#1C1917] bg-[#1C1917] text-[#FAF8F5] hover:bg-[#B8860B] hover:border-[#B8860B]"
      }`}
    >
      <Video className="h-4 w-4" />
      Book Video Call / Showroom Visit
    </button>
  );
}
