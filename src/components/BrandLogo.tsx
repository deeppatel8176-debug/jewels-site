import React from "react";

export function BrandLogo({
  variant = "light",
}: {
  variant?: "light" | "dark";
}) {
  const titleColor = variant === "dark" ? "text-[#FAF8F5]" : "text-[#1C1917]";
  const subColor = variant === "dark" ? "text-[#D4AF37]" : "text-[#B8860B]";

  return (
    <div className="flex items-center gap-3">
      <img
        src="/images/gunvantlal-logo.png"
        alt="Gunvantlal & Sons"
        className="h-10 w-10 shrink-0 rounded-full object-cover ring-1 ring-[#D4AF37]/40"
      />
      <div className="flex flex-col">
        <span
          className={`font-serif text-lg font-semibold tracking-[0.08em] sm:text-xl ${titleColor}`}
        >
          GUNVANTLAL &amp; SONS
        </span>
        <span
          className={`text-[9px] font-semibold uppercase tracking-[0.28em] ${subColor}`}
        >
          Surat • Est. 1968
        </span>
      </div>
    </div>
  );
}
