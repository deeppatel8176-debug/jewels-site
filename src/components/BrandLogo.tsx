import React from "react";

export function BrandLogo({
  variant = "light",
}: {
  variant?: "light" | "dark";
}) {
  const titleColor = variant === "dark" ? "text-[#FAF8F5]" : "text-[#1C1917]";
  const accentColor = variant === "dark" ? "#D4AF37" : "#B8860B";
  const subColor = variant === "dark" ? "text-[#D4AF37]" : "text-[#B8860B]";

  return (
    <div className="flex items-center gap-3">
      {/* Simple Minimalist Diamond Line Mark */}
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 36 36"
        fill="none"
        className="h-8 w-8 shrink-0"
        aria-hidden="true"
      >
        <polygon
          points="18,4 32,18 18,32 4,18"
          stroke={accentColor}
          strokeWidth="1.75"
        />
        <polygon
          points="18,9 27,18 18,27 9,18"
          stroke={accentColor}
          strokeOpacity="0.45"
          strokeWidth="1"
        />
        <circle cx="18" cy="18" r="2.2" fill={accentColor} />
      </svg>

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
