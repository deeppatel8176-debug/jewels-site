import Link from "next/link";
import { Award, MapPin, Phone, ShieldCheck } from "lucide-react";
import { BrandLogo } from "@/components/BrandLogo";

export function Footer() {
  return (
    <footer className="border-t border-[#D4AF37]/20 bg-[#16120F] text-[#FAF8F5]">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div>
            <BrandLogo variant="dark" />
            <p className="mt-4 text-sm leading-relaxed text-[#FAF8F5]/70">
              Three generations of uncompromising purity, Surat-cut natural diamonds,
              and transparent craftsmanship for India&apos;s finest families.
            </p>
            <div className="mt-5 flex flex-wrap gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[#D4AF37]/35 bg-white/5 px-3 py-1 text-[10px] font-semibold uppercase tracking-wider text-[#D4AF37]">
                <ShieldCheck className="h-3 w-3" /> BIS 916 HUID
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[#D4AF37]/35 bg-white/5 px-3 py-1 text-[10px] font-semibold uppercase tracking-wider text-[#D4AF37]">
                <Award className="h-3 w-3" /> IGI &amp; GIA
              </span>
            </div>
          </div>

          {/* Collections */}
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-[#D4AF37]">
              Collections
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[#FAF8F5]/75">
              <li><Link href="/collections/gold" className="transition hover:text-[#D4AF37]">22K Heritage Gold</Link></li>
              <li><Link href="/collections/diamond" className="transition hover:text-[#D4AF37]">IGI &amp; GIA Diamonds</Link></li>
              <li><Link href="/collections/bridal" className="transition hover:text-[#D4AF37]">Royal Bridal Trousseau</Link></li>
              <li><Link href="/collections/daily-wear" className="transition hover:text-[#D4AF37]">Daily Wear Minimal</Link></li>
              <li><Link href="/collections/silver-gifting" className="transition hover:text-[#D4AF37]">925 Silver &amp; Gifting</Link></li>
            </ul>
          </div>

          {/* Policies & Care */}
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-[#D4AF37]">
              Client Care &amp; Policies
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[#FAF8F5]/75">
              <li><Link href="/policies/lifetime-exchange" className="transition hover:text-[#D4AF37]">Lifetime Exchange &amp; Buyback</Link></li>
              <li><Link href="/policies/insured-shipping" className="transition hover:text-[#D4AF37]">Insured Shipping &amp; Transit</Link></li>
              <li><Link href="/policies/privacy" className="transition hover:text-[#D4AF37]">Privacy Policy</Link></li>
              <li><Link href="/policies/terms" className="transition hover:text-[#D4AF37]">Terms of Service</Link></li>
              <li><Link href="/about" className="transition hover:text-[#D4AF37]">Our Surat Heritage</Link></li>
              <li><Link href="/admin" className="transition hover:text-[#D4AF37]">Owner Admin Portal</Link></li>
            </ul>
          </div>

          {/* Showroom */}
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-[#D4AF37]">
              Surat Flagship Salon
            </h3>
            <div className="mt-4 space-y-3 text-sm text-[#FAF8F5]/75">
              <p className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#D4AF37]" />
                <span>
                  104, Heritage Plaza, Ghod Dod Road, Athwa, Surat, Gujarat 395007
                </span>
              </p>
              <p className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 shrink-0 text-[#D4AF37]" />
                <span>+91 98250 12345 (Concierge)</span>
              </p>
              <p className="text-xs text-[#FAF8F5]/55">
                Tue – Sun: 11:00 AM – 8:30 PM IST (Monday Closed)
              </p>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-6 text-xs text-[#FAF8F5]/50 sm:flex-row">
          <p>© 2026 Gunvantlal &amp; Sons Jewellers Pvt. Ltd., Surat. All rights reserved.</p>
          <p>Insured Pan-India Delivery • UPI, Cards &amp; Netbanking via Razorpay</p>
        </div>
      </div>
    </footer>
  );
}
