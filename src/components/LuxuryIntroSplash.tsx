"use client";

import React, { useEffect, useState } from "react";

export function LuxuryIntroSplash() {
  const [phase, setPhase] = useState<"visible" | "exiting" | "done">("visible");

  useEffect(() => {
    const exitTimer = setTimeout(() => {
      setPhase("exiting");
    }, 1050);

    const doneTimer = setTimeout(() => {
      setPhase("done");
    }, 1800);

    return () => {
      clearTimeout(exitTimer);
      clearTimeout(doneTimer);
    };
  }, []);

  if (phase === "done") return null;

  return (
    <div
      aria-hidden="true"
      className={`fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#14100D] transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
        phase === "exiting"
          ? "pointer-events-none -translate-y-4 opacity-0"
          : "opacity-100"
      }`}
    >
      <div
        className={`flex flex-col items-center text-center transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          phase === "exiting" ? "scale-95 opacity-0" : "animate-logo-reveal"
        }`}
      >
        <img
          src="/images/gunvantlal-logo.png"
          alt="Gunvantlal & Sons"
          className="h-20 w-20 rounded-full object-cover ring-1 ring-[#D4AF37]/50 shadow-2xl sm:h-24 sm:w-24"
        />

        <h2 className="mt-5 font-serif text-2xl font-medium tracking-[0.2em] text-[#FAF8F5] sm:text-3xl">
          GUNVANTLAL &amp; SONS
        </h2>

        <p className="mt-1.5 text-[10px] font-medium uppercase tracking-[0.34em] text-[#D4AF37]">
          Surat • Est. 1968
        </p>

        <div className="mt-5 h-[1px] w-0 bg-gradient-to-r from-transparent via-[#D4AF37] to-transparent animate-gold-line" />
      </div>
    </div>
  );
}
