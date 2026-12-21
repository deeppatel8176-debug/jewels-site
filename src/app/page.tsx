import { Suspense } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Award,
  CheckCircle2,
  MapPin,
  RefreshCw,
  ShieldCheck,
  Sparkles,
  Star,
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
          className="group relative aspect-[4/5] overflow-hidden rounded-2xl border border-[#E8E1D5] bg-[#1C1917] shadow-luxury transition-all duration-300 hover:-translate-y-1 hover:shadow-luxury-hover"
        >
          <img
            src={cat.banner_url}
            alt={cat.name}
            className="h-full w-full object-cover transition duration-700 ease-out group-hover:scale-110"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#14100D]/90 via-[#14100D]/30 to-transparent" />
          <div className="absolute inset-x-0 bottom-0 p-4 text-left">
            <h3 className="font-serif text-xl font-semibold leading-tight text-[#FAF8F5] group-hover:text-[#F6E299] transition-colors">
              {cat.name}
            </h3>
            <p className="mt-1 line-clamp-2 text-[11px] leading-snug text-[#FAF8F5]/75">
              {cat.description}
            </p>
            <span className="mt-2.5 inline-flex items-center gap-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-[#D4AF37]">
              Explore <ArrowRight className="h-3 w-3 transition-transform group-hover:translate-x-1" />
            </span>
          </div>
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
      {/* 1. Cinematic Heritage Hero */}
      <section className="relative overflow-hidden bg-[#14100D] text-[#FAF8F5]">
        <img
          src="/images/hero-heritage.jpg"
          alt="Gunvantlal & Sons Heritage 22K Gold Jewellery"
          className="absolute inset-0 h-full w-full object-cover object-center opacity-90"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#120E0B]/95 via-[#120E0B]/70 to-transparent" />
        <div className="relative mx-auto max-w-7xl px-4 py-24 sm:px-6 sm:py-32 lg:px-8 lg:py-36">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#D4AF37]/40 bg-[#1C1917]/75 px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.22em] text-[#F6E299] backdrop-blur-md">
              <Sparkles className="h-3.5 w-3.5 text-[#D4AF37]" />
              Surat Heritage Jewellers • Est. 1968
            </div>

            <h1 className="mt-6 font-serif text-5xl font-semibold leading-[1.06] tracking-tight sm:text-6xl lg:text-7xl">
              Heirloom Purity.
              <br />
              <span className="bg-gradient-to-r from-[#F6E299] via-[#D4AF37] to-[#B8860B] bg-clip-text text-transparent">
                Crafted in Surat.
              </span>
            </h1>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-[#FAF8F5]/80 sm:text-lg">
              BIS 916 HUID hallmarked 22K gold, IGI &amp; GIA certified Surat-cut
              natural diamonds, and royal bridal trousseaus—backed by transparent
              live bullion pricing and 100% insured vault transit.
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-4">
              <Link
                href="/collections/all"
                className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#E6C667] to-[#C8961E] px-8 py-4 text-xs font-bold uppercase tracking-[0.18em] text-[#14100D] shadow-lg transition hover:brightness-110"
              >
                Explore Creations
                <ArrowRight className="h-4 w-4" />
              </Link>
              <BookConsultationButton variant="dark" />
            </div>

            <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-3 border-t border-white/15 pt-6 text-xs text-[#FAF8F5]/75">
              <div>
                <span className="block font-serif text-xl font-semibold text-[#F6E299]">58+ Years</span>
                Surat Heritage
              </div>
              <div className="h-6 w-px bg-white/15" />
              <div>
                <span className="block font-serif text-xl font-semibold text-[#F6E299]">100% HUID</span>
                BIS Hallmarked
              </div>
              <div className="h-6 w-px bg-white/15" />
              <div>
                <span className="block font-serif text-xl font-semibold text-[#F6E299]">Zero Deduction</span>
                Lifetime Exchange
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Elevated Trust Strip */}
      <section className="relative z-10 mx-auto -mt-8 w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-6 rounded-2xl border border-[#E8E1D5] bg-white p-6 shadow-luxury sm:grid-cols-2 lg:grid-cols-4">
          <div className="flex items-start gap-3.5">
            <div className="rounded-full bg-[#064E3B]/10 p-2.5 text-[#064E3B]">
              <ShieldCheck className="h-5 w-5" />
            </div>
            <div>
              <h2 className="text-xs font-bold uppercase tracking-wider text-[#1C1917]">
                100% BIS HUID Hallmarked
              </h2>
              <p className="mt-1 text-xs leading-relaxed text-[#1C1917]/65">
                Every 22K &amp; 18K piece carries a verifiable 6-digit HUID code.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3.5">
            <div className="rounded-full bg-[#B8860B]/10 p-2.5 text-[#B8860B]">
              <Award className="h-5 w-5" />
            </div>
            <div>
              <h2 className="text-xs font-bold uppercase tracking-wider text-[#1C1917]">
                IGI &amp; GIA Certified
              </h2>
              <p className="mt-1 text-xs leading-relaxed text-[#1C1917]/65">
                Natural, conflict-free Surat-cut diamonds with original lab dossiers.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3.5">
            <div className="rounded-full bg-[#064E3B]/10 p-2.5 text-[#064E3B]">
              <RefreshCw className="h-5 w-5" />
            </div>
            <div>
              <h2 className="text-xs font-bold uppercase tracking-wider text-[#1C1917]">
                100% Lifetime Exchange
              </h2>
              <p className="mt-1 text-xs leading-relaxed text-[#1C1917]/65">
                Zero deduction on gold weight at prevailing Surat market rates.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3.5">
            <div className="rounded-full bg-[#B8860B]/10 p-2.5 text-[#B8860B]">
              <Truck className="h-5 w-5" />
            </div>
            <div>
              <h2 className="text-xs font-bold uppercase tracking-wider text-[#1C1917]">
                Insured Vault Transit
              </h2>
              <p className="mt-1 text-xs leading-relaxed text-[#1C1917]/65">
                Tamper-proof delivery via Sequel &amp; BlueDart with OTP handover.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Editorial Category Tiles */}
      <section className="mx-auto w-full max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="mb-10 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#B8860B]">
              Curated Categories
            </p>
            <h2 className="mt-1 font-serif text-3xl font-semibold text-[#1C1917] sm:text-4xl">
              Crafted for Every Milestone
            </h2>
          </div>
          <Link
            href="/collections/all"
            className="inline-flex items-center gap-1.5 rounded-full border border-[#E8E1D5] bg-white px-4 py-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#1C1917] transition hover:border-[#B8860B] hover:text-[#B8860B]"
          >
            View Full Catalog
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        <Suspense
          fallback={
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
              {Array.from({ length: 5 }).map((_, i) => (
                <div key={i} className="aspect-[4/5] animate-pulse rounded-2xl border border-[#E8E1D5] bg-white" />
              ))}
            </div>
          }
        >
          <CategoriesSection />
        </Suspense>
      </section>

      {/* 4. Featured Creations */}
      <section className="bg-[#F3EFE8]/75 py-18">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-10 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#B8860B]">
                Signature Editions
              </p>
              <h2 className="mt-1 font-serif text-3xl font-semibold text-[#1C1917] sm:text-4xl">
                Featured Heirloom Pieces
              </h2>
            </div>
            <Link
              href="/collections/all"
              className="inline-flex items-center gap-1.5 rounded-full border border-[#E8E1D5] bg-white px-4 py-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#1C1917] transition hover:border-[#B8860B] hover:text-[#B8860B]"
            >
              Shop All Pieces
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <Suspense
            fallback={
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
                {Array.from({ length: 4 }).map((_, i) => (
                  <div key={i} className="h-96 animate-pulse rounded-2xl border border-[#E8E1D5] bg-white" />
                ))}
              </div>
            }
          >
            <FeaturedProductsSection />
          </Suspense>
        </div>
      </section>

      {/* 5. Dark Luxury Atelier Band */}
      <section className="bg-[#181411] py-16 text-[#FAF8F5]">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-7">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#D4AF37]">
              Transparent Bullion Promise
            </p>
            <h2 className="mt-2 font-serif text-3xl font-semibold leading-tight sm:text-4xl">
              Every Gram Accounted For. Every Diamond Certified.
            </h2>
            <p className="mt-4 max-w-2xl text-sm leading-relaxed text-[#FAF8F5]/75">
              Unlike opaque retail markups, every Gunvantlal &amp; Sons creation displays
              its exact net gold weight, live Surat bullion rate, stone charges, making
              charges, and 3% GST upfront—before you add to bag.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                href="/policies/lifetime-exchange"
                className="rounded-full border border-[#D4AF37]/45 px-5 py-2.5 text-xs font-semibold uppercase tracking-wider text-[#F6E299] transition hover:bg-[#D4AF37] hover:text-[#181411]"
              >
                Lifetime Exchange Policy
              </Link>
              <Link
                href="/about"
                className="rounded-full border border-white/20 px-5 py-2.5 text-xs font-semibold uppercase tracking-wider text-[#FAF8F5] transition hover:border-white"
              >
                Our 1968 Heritage
              </Link>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4 lg:col-span-5">
            <div className="rounded-2xl border border-white/10 bg-white/5 p-5">
              <p className="font-serif text-3xl font-semibold text-[#F6E299]">916 / 750</p>
              <p className="mt-1 text-xs text-[#FAF8F5]/70">Laser-etched BIS HUID purity on every ornament</p>
            </div>
            <div className="rounded-2xl border border-white/10 bg-white/5 p-5">
              <p className="font-serif text-3xl font-semibold text-[#F6E299]">VVS-EF</p>
              <p className="mt-1 text-xs text-[#FAF8F5]/70">Hand-selected natural Surat diamonds with IGI/GIA</p>
            </div>
          </div>
        </div>
      </section>

      {/* 6. Customer Testimonials */}
      <section className="mx-auto w-full max-w-7xl px-4 py-18 sm:px-6 lg:px-8">
        <div className="text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#B8860B]">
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
              className="flex flex-col justify-between rounded-2xl border border-[#E8E1D5] bg-white p-7 shadow-luxury"
            >
              <div>
                <div className="mb-4 flex gap-1 text-[#D4AF37]">
                  {Array.from({ length: 5 }).map((_, idx) => (
                    <Star key={idx} className="h-3.5 w-3.5 fill-current" />
                  ))}
                </div>
                <p className="font-serif text-lg italic leading-relaxed text-[#1C1917]/85">
                  &ldquo;{t.quote}&rdquo;
                </p>
              </div>
              <footer className="mt-6 flex items-center gap-2.5 border-t border-[#F3EFE8] pt-4 text-xs">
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

      {/* 7. Surat Showroom Location Section */}
      <section className="border-t border-[#E8E1D5] bg-white py-18">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#B8860B]">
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
                className="rounded-full border border-[#E8E1D5] px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#1C1917] transition hover:border-[#1C1917]"
              >
                Read Our Heritage
              </Link>
            </div>
          </div>

          <div className="rounded-3xl border border-[#E8E1D5] bg-[#FAF8F5] p-8 shadow-luxury">
            <div className="rounded-2xl border border-[#D4AF37]/35 bg-white p-6">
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
