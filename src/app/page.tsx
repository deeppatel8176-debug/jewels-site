import { Suspense } from "react";
import Link from "next/link";
import {
  Award,
  CheckCircle2,
  MapPin,
  RefreshCw,
  ShieldCheck,
  Sparkles,
  Truck,
} from "lucide-react";
import { getCategories, getLiveMetalRates, getProducts } from "@/lib/catalog-service";
import { ProductCard } from "@/components/ProductCard";
import { BookConsultationButton } from "@/components/BookConsultationButton";

async function FeaturedProductsSection() {
  const [products, rates] = await Promise.all([
    getProducts({ featuredOnly: true }),
    getLiveMetalRates(),
  ]);

  return (
    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
      {products.slice(0, 4).map((product) => (
        <ProductCard key={product.id} product={product} rates={rates} />
      ))}
    </div>
  );
}

async function CategoriesSection() {
  const categories = await getCategories();

  return (
    <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
      {categories.map((cat) => (
        <Link
          key={cat.id}
          href={`/collections/${cat.slug}`}
          className="group relative overflow-hidden border border-[#E6DFD3] bg-white p-4 text-center transition hover:border-[#B8860B] hover:shadow-md"
        >
          <div className="mx-auto aspect-square w-full max-w-[160px] overflow-hidden bg-[#F7F4EE]">
            <img
              src={cat.banner_url}
              alt={cat.name}
              className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
            />
          </div>
          <h3 className="mt-4 font-serif text-lg font-semibold text-[#1C1917] group-hover:text-[#B8860B]">
            {cat.name}
          </h3>
          <p className="mt-1 line-clamp-2 text-xs text-[#1C1917]/65">
            {cat.description}
          </p>
        </Link>
      ))}
    </div>
  );
}

export default function HomePage() {
  const testimonials = [
    {
      quote:
        "We purchased our daughter's entire bridal Rajwadi haar and Polki choker from Gunvantlal & Sons. Every gram and diamond carat matched the invoice and IGI certificate to perfection.",
      author: "Kajal & Pranav Mehta",
      city: "Surat, Gujarat",
    },
    {
      quote:
        "I ordered a 1.2ct GIA solitaire ring from Mumbai after inspecting it live on a WhatsApp video call. Sequel Logistics delivered it with OTP verification in 48 hours.",
      author: "Dr. Rohan Parekh",
      city: "Mumbai, Maharashtra",
    },
    {
      quote:
        "Their transparent price breakup—showing exact 22K rate, making charges, and 3% GST—is why our family has trusted Gunvantlal & Sons for three generations.",
      author: "Bhavna Desai",
      city: "Ahmedabad, Gujarat",
    },
  ];

  return (
    <div className="flex flex-col">
      {/* 1. Full-Bleed Heritage Hero */}
      <section className="relative overflow-hidden bg-[#1C1917] text-[#FAF8F5]">
        <img
          src="/images/hero-heritage.jpg"
          alt="Gunvantlal & Sons Heritage 22K Gold Jewellery"
          className="absolute inset-0 h-full w-full object-cover opacity-85"
        />
        <div className="relative mx-auto max-w-7xl px-4 py-24 sm:px-6 sm:py-32 lg:px-8">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 border border-[#D4AF37]/50 bg-[#1C1917]/70 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#D4AF37]">
              <Sparkles className="h-3.5 w-3.5" />
              Surat Heritage Jewellers • Est. 1968
            </div>
            <h1 className="mt-5 font-serif text-4xl font-semibold leading-[1.1] tracking-tight sm:text-6xl">
              Heirloom Purity.
              <br />
              <span className="text-[#D4AF37]">Crafted in Surat.</span>
            </h1>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-[#FAF8F5]/80 sm:text-lg">
              Discover BIS 916 HUID hallmarked 22K gold, IGI &amp; GIA certified
              Surat-cut natural diamonds, and bespoke bridal trousseaus—backed by
              transparent live bullion pricing and 100% insured transit.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Link
                href="/collections/all"
                className="bg-[#D4AF37] px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.18em] text-[#1C1917] transition hover:bg-[#FAF8F5]"
              >
                Explore Creations
              </Link>
              <BookConsultationButton variant="dark" />
            </div>
          </div>
        </div>
      </section>

      {/* 2. Surat Craftsmanship & Trust Strip */}
      <section className="border-b border-[#E6DFD3] bg-white py-8">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-6 px-4 sm:grid-cols-2 lg:grid-cols-4 sm:px-6 lg:px-8">
          <div className="flex items-start gap-3.5">
            <ShieldCheck className="mt-0.5 h-6 w-6 shrink-0 text-[#064E3B]" />
            <div>
              <h2 className="text-xs font-semibold uppercase tracking-wider text-[#1C1917]">
                100% BIS HUID Hallmarked
              </h2>
              <p className="mt-1 text-xs text-[#1C1917]/65">
                Every 22K &amp; 18K piece carries a verifiable 6-digit HUID code.
              </p>
            </div>
          </div>
          <div className="flex items-start gap-3.5">
            <Award className="mt-0.5 h-6 w-6 shrink-0 text-[#B8860B]" />
            <div>
              <h2 className="text-xs font-semibold uppercase tracking-wider text-[#1C1917]">
                IGI &amp; GIA Certified
              </h2>
              <p className="mt-1 text-xs text-[#1C1917]/65">
                Natural, conflict-free Surat-cut diamonds with original lab dossiers.
              </p>
            </div>
          </div>
          <div className="flex items-start gap-3.5">
            <RefreshCw className="mt-0.5 h-6 w-6 shrink-0 text-[#064E3B]" />
            <div>
              <h2 className="text-xs font-semibold uppercase tracking-wider text-[#1C1917]">
                100% Lifetime Exchange
              </h2>
              <p className="mt-1 text-xs text-[#1C1917]/65">
                Zero deduction on gold weight at prevailing Surat market rates.
              </p>
            </div>
          </div>
          <div className="flex items-start gap-3.5">
            <Truck className="mt-0.5 h-6 w-6 shrink-0 text-[#B8860B]" />
            <div>
              <h2 className="text-xs font-semibold uppercase tracking-wider text-[#1C1917]">
                Insured Vault Transit
              </h2>
              <p className="mt-1 text-xs text-[#1C1917]/65">
                Tamper-proof delivery via Sequel &amp; BlueDart with OTP handover.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Category Tiles */}
      <section className="mx-auto w-full max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="mb-10 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#B8860B]">
              Curated Categories
            </p>
            <h2 className="mt-1 font-serif text-3xl font-semibold text-[#1C1917] sm:text-4xl">
              Crafted for Every Milestone
            </h2>
          </div>
          <Link
            href="/collections/all"
            className="text-xs font-semibold uppercase tracking-[0.16em] text-[#1C1917] underline decoration-[#B8860B] underline-offset-4 hover:text-[#B8860B]"
          >
            View Full Catalog
          </Link>
        </div>

        <Suspense
          fallback={
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
              {Array.from({ length: 5 }).map((_, i) => (
                <div key={i} className="h-64 animate-pulse border border-[#E6DFD3] bg-white" />
              ))}
            </div>
          }
        >
          <CategoriesSection />
        </Suspense>
      </section>

      {/* 4. Featured Creations */}
      <section className="bg-[#F3EFE8]/70 py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-10 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#B8860B]">
                Signature Editions
              </p>
              <h2 className="mt-1 font-serif text-3xl font-semibold text-[#1C1917] sm:text-4xl">
                Featured Heirloom Pieces
              </h2>
            </div>
            <Link
              href="/collections/all"
              className="text-xs font-semibold uppercase tracking-[0.16em] text-[#1C1917] underline decoration-[#B8860B] underline-offset-4 hover:text-[#B8860B]"
            >
              Shop All Pieces
            </Link>
          </div>

          <Suspense
            fallback={
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
                {Array.from({ length: 4 }).map((_, i) => (
                  <div key={i} className="h-96 animate-pulse border border-[#E6DFD3] bg-white" />
                ))}
              </div>
            }
          >
            <FeaturedProductsSection />
          </Suspense>
        </div>
      </section>

      {/* 5. Customer Testimonials */}
      <section className="mx-auto w-full max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#B8860B]">
            Generational Trust
          </p>
          <h2 className="mt-1 font-serif text-3xl font-semibold text-[#1C1917] sm:text-4xl">
            Stories from Our Patrons
          </h2>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
          {testimonials.map((t) => (
            <blockquote
              key={t.author}
              className="flex flex-col justify-between border border-[#E6DFD3] bg-white p-6"
            >
              <p className="font-serif text-lg italic leading-relaxed text-[#1C1917]/85">
                &ldquo;{t.quote}&rdquo;
              </p>
              <footer className="mt-6 flex items-center gap-2 border-t border-[#F3EFE8] pt-4 text-xs">
                <CheckCircle2 className="h-4 w-4 text-[#064E3B]" />
                <div>
                  <span className="font-semibold text-[#1C1917]">{t.author}</span>
                  <span className="text-[#1C1917]/55"> • {t.city}</span>
                </div>
              </footer>
            </blockquote>
          ))}
        </div>
      </section>

      {/* 6. Surat Showroom Location Section */}
      <section className="border-t border-[#E6DFD3] bg-white py-16">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#B8860B]">
              Visit Our Flagship Salon
            </p>
            <h2 className="mt-2 font-serif text-3xl font-semibold text-[#1C1917] sm:text-4xl">
              Ghod Dod Road, Surat
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-[#1C1917]/75">
              Experience our private bridal lounge, inspect certified diamonds under
              10x magnification, and consult directly with our master karigars and
              gemologists in the heart of Surat.
            </p>
            <div className="mt-6 space-y-2.5 text-sm text-[#1C1917]">
              <p className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#B8860B]" />
                <span>104, Heritage Plaza, Ghod Dod Road, Athwa, Surat, Gujarat 395007</span>
              </p>
              <p className="pl-6.5 text-xs text-[#1C1917]/65">
                Open Tuesday – Sunday, 11:00 AM – 8:30 PM IST • Valet Parking Available
              </p>
            </div>
            <div className="mt-7 flex flex-wrap gap-3">
              <BookConsultationButton variant="light" />
              <Link
                href="/about"
                className="border border-[#E6DFD3] px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#1C1917] hover:border-[#1C1917]"
              >
                Read Our Heritage
              </Link>
            </div>
          </div>

          <div className="border border-[#E6DFD3] bg-[#FAF8F5] p-8">
            <div className="border border-[#D4AF37]/40 bg-white p-6">
              <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#B8860B]">
                Live Video Concierge
              </p>
              <h3 className="mt-2 font-serif text-2xl font-semibold text-[#1C1917]">
                Shopping from Outside Surat?
              </h3>
              <p className="mt-2 text-sm text-[#1C1917]/70">
                Book a private HD WhatsApp video session. Try-on scale previews,
                hallmark verification, and transparent price sheets shared live.
              </p>
              <ul className="mt-4 space-y-2 text-xs text-[#1C1917]/80">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-[#064E3B]" />
                  Pan-India &amp; NRI family consultations
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-[#064E3B]" />
                  Custom bridal sizing &amp; engraving guidance
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
