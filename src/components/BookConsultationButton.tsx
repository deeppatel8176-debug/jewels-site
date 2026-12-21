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
      className={`inline-flex items-center gap-2 rounded-full border px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] transition-all duration-300 ${
        variant === "dark"
          ? "border-[#FAF8F5]/35 bg-white/5 text-[#FAF8F5] backdrop-blur-sm hover:border-[#D4AF37] hover:bg-[#D4AF37]/15 hover:text-[#F6E299]"
          : "border-[#1C1917] bg-[#1C1917] text-[#FAF8F5] shadow-sm hover:border-[#B8860B] hover:bg-[#B8860B]"
      }`}
    >
      <Video className="h-4 w-4" />
      Book Video Call / Visit
    </button>
  );
}
