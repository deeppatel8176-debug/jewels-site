import Link from "next/link";
import { BrandLogo } from "@/components/BrandLogo";

export function Footer() {
  return (
    <footer className="border-t border-[#E8E1D5] bg-[#16120F] text-[#FAF8F5]">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-4">
          <div>
            <BrandLogo variant="dark" />
            <p className="mt-4 text-sm leading-relaxed text-[#FAF8F5]/65">
              BIS 916 gold &amp; certified Surat diamonds since 1968.
            </p>
          </div>

          <div>
            <h3 className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#D4AF37]">
              Collections
            </h3>
            <ul className="mt-4 space-y-2 text-sm text-[#FAF8F5]/70">
              <li><Link href="/collections/gold" className="hover:text-[#D4AF37]">22K Gold</Link></li>
              <li><Link href="/collections/diamond" className="hover:text-[#D4AF37]">Diamonds</Link></li>
              <li><Link href="/collections/bridal" className="hover:text-[#D4AF37]">Bridal</Link></li>
              <li><Link href="/collections/daily-wear" className="hover:text-[#D4AF37]">Daily Wear</Link></li>
              <li><Link href="/collections/silver-gifting" className="hover:text-[#D4AF37]">925 Silver</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#D4AF37]">
              Client Care
            </h3>
            <ul className="mt-4 space-y-2 text-sm text-[#FAF8F5]/70">
              <li><Link href="/policies/lifetime-exchange" className="hover:text-[#D4AF37]">Lifetime Exchange</Link></li>
              <li><Link href="/policies/insured-shipping" className="hover:text-[#D4AF37]">Insured Shipping</Link></li>
              <li><Link href="/policies/privacy" className="hover:text-[#D4AF37]">Privacy Policy</Link></li>
              <li><Link href="/policies/terms" className="hover:text-[#D4AF37]">Terms of Service</Link></li>
              <li><Link href="/about" className="hover:text-[#D4AF37]">Heritage</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#D4AF37]">
              Surat Salon
            </h3>
            <p className="mt-4 text-sm leading-relaxed text-[#FAF8F5]/70">
              104, Heritage Plaza, Ghod Dod Road, Surat 395007
            </p>
            <p className="mt-2 text-sm text-[#FAF8F5]/70">+91 98250 12345</p>
            <Link
              href="/admin"
              className="mt-4 inline-block text-xs text-[#FAF8F5]/45 hover:text-[#D4AF37]"
            >
              Admin Portal
            </Link>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-6 text-xs text-[#FAF8F5]/45 sm:flex-row">
          <p>© 2026 Gunvantlal &amp; Sons, Surat.</p>
          <p>Insured Pan-India Delivery • Razorpay</p>
        </div>
      </div>
    </footer>
  );
}
