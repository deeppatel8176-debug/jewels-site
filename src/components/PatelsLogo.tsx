import React from "react";

export function PatelsLogo({
  variant = "light",
}: {
  variant?: "light" | "dark";
}) {
  const titleColor = variant === "dark" ? "text-[#FAF8F5]" : "text-[#1C1917]";
  const subColor = variant === "dark" ? "text-[#D4AF37]" : "text-[#B8860B]";

  return (
    <div className="flex items-center gap-3">
      {/* Heritage Diamond Seal Monogram */}
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 64 64"
        fill="none"
        className="h-10 w-10 shrink-0"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="patelsCrestGold" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#F6E299" />
            <stop offset="50%" stopColor="#D4AF37" />
            <stop offset="100%" stopColor="#8A6106" />
          </linearGradient>
        </defs>
        <rect
          width="64"
          height="64"
          rx="14"
          fill={variant === "dark" ? "#26221E" : "#1C1917"}
        />
        <polygon
          points="32,6 54,18 58,32 54,46 32,58 10,46 6,32 10,18"
          stroke="url(#patelsCrestGold)"
          strokeWidth="2"
          fill="none"
        />
        <polygon
          points="32,10 50,20 53,32 50,44 32,54 14,44 11,32 14,20"
          stroke="url(#patelsCrestGold)"
          strokeOpacity="0.35"
          strokeWidth="1"
          fill="none"
        />
        <polygon
          points="32,13 34.2,17.5 38.5,19.5 34.2,21.5 32,26 29.8,21.5 25.5,19.5 29.8,17.5"
          fill="url(#patelsCrestGold)"
        />
        <text
          x="32"
          y="45"
          textAnchor="middle"
          fontFamily="Georgia, 'Times New Roman', serif"
          fontSize="29"
          fontWeight="700"
          fill="url(#patelsCrestGold)"
        >
          P
        </text>
      </svg>

      <div className="flex flex-col">
        <span
          className={`font-serif text-xl font-semibold tracking-[0.12em] sm:text-2xl ${titleColor}`}
        >
          PATEL&apos;S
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
