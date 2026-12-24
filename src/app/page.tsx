import { Suspense } from "react";
import Link from "next/link";
import { ArrowRight, MapPin } from "lucide-react";
import { getCategories, getLiveMetalRates, getProducts } from "@/lib/catalog-service";
import { ProductCard } from "@/components/ProductCard";
import { BookConsultationButton } from "@/components/BookConsultationButton";
import { LuxuryIntroSplash } from "@/components/LuxuryIntroSplash";

async function FeaturedProductsSection() {
  const [products, rates] = await Promise.all([
    getProducts({ featuredOnly: true }),
    getLiveMetalRates(),
  ]);

  return (
    <div className="grid grid-cols-1 gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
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
          className="group relative aspect-[4/5] overflow-hidden rounded-2xl bg-[#1C1917]"
        >
          <img
            src={cat.banner_url}
            alt={cat.name}
            className="h-full w-full object-cover transition duration-700 ease-out group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent" />
          <div className="absolute inset-x-0 bottom-0 p-4">
            <h3 className="font-serif text-xl font-medium text-[#FAF8F5] transition-colors group-hover:text-[#F6E299]">
              {cat.name}
            </h3>
          </div>
        </Link>
      ))}
    </div>
  );
}

export default function HomePage() {
  return (
    <div className="flex flex-col">
      <LuxuryIntroSplash />
      {/* 1. Quiet Luxury Hero */}
      <section className="relative overflow-hidden bg-[#14100D] text-[#FAF8F5]">
        <img
          src="/images/hero-heritage.jpg"
          alt="Gunvantlal & Sons Heritage 22K Gold Jewellery"
          className="absolute inset-0 h-full w-full object-cover object-center opacity-90"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#120E0B]/92 via-[#120E0B]/55 to-transparent" />
        <div className="relative mx-auto max-w-7xl px-4 py-28 sm:px-6 sm:py-36 lg:px-8 lg:py-44">
          <div className="max-w-xl">
            <p className="text-[11px] font-medium uppercase tracking-[0.28em] text-[#D4AF37]">
              Surat • Est. 1968
            </p>

            <h1 className="mt-4 font-serif text-5xl font-medium leading-[1.06] tracking-tight sm:text-6xl lg:text-7xl">
              Heirloom Purity.
              <br />
              <span className="text-[#E6C667]">Crafted in Surat.</span>
            </h1>

            <p className="mt-5 text-base font-light text-[#FAF8F5]/80 sm:text-lg">
              BIS 916 HUID gold &amp; certified natural diamonds.
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-4">
              <Link
                href="/collections/all"
                className="inline-flex items-center gap-2 rounded-full bg-[#E6C667] px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.18em] text-[#14100D] transition hover:bg-[#FAF8F5]"
              >
                Explore Creations
                <ArrowRight className="h-4 w-4" />
              </Link>
              <BookConsultationButton variant="dark" />
            </div>
          </div>
        </div>
      </section>

      {/* 2. Minimal Trust Line */}
      <section className="border-b border-[#E8E1D5]/80 bg-white">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-center gap-x-10 gap-y-3 px-4 py-5 text-[11px] font-medium uppercase tracking-[0.18em] text-[#1C1917]/70 sm:px-6 lg:px-8">
          <span>BIS 916 HUID Hallmarked</span>
          <span className="hidden text-[#B8860B] sm:inline">•</span>
          <span>IGI &amp; GIA Certified</span>
          <span className="hidden text-[#B8860B] sm:inline">•</span>
          <span>100% Lifetime Exchange</span>
          <span className="hidden text-[#B8860B] sm:inline">•</span>
          <span>Insured Vault Transit</span>
        </div>
      </section>

      {/* 3. Curated Categories */}
      <section className="mx-auto w-full max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="mb-10 flex items-end justify-between">
          <div>
            <p className="text-[11px] font-medium uppercase tracking-[0.24em] text-[#B8860B]">
              Collections
            </p>
            <h2 className="mt-1 font-serif text-3xl font-medium text-[#1C1917] sm:text-4xl">
              Crafted for Every Milestone
            </h2>
          </div>
          <Link
            href="/collections/all"
            className="text-xs font-medium uppercase tracking-[0.16em] text-[#1C1917]/75 transition hover:text-[#B8860B]"
          >
            View All →
          </Link>
        </div>

        <Suspense
          fallback={
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
              {Array.from({ length: 5 }).map((_, i) => (
                <div key={i} className="aspect-[4/5] animate-pulse rounded-2xl bg-[#F3EFE8]" />
              ))}
            </div>
          }
        >
          <CategoriesSection />
        </Suspense>
      </section>

      {/* 4. Featured Heirloom Pieces */}
      <section className="bg-white py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-10 flex items-end justify-between">
            <div>
              <p className="text-[11px] font-medium uppercase tracking-[0.24em] text-[#B8860B]">
                Signature Pieces
              </p>
              <h2 className="mt-1 font-serif text-3xl font-medium text-[#1C1917] sm:text-4xl">
                Featured Creations
              </h2>
            </div>
            <Link
              href="/collections/all"
              className="text-xs font-medium uppercase tracking-[0.16em] text-[#1C1917]/75 transition hover:text-[#B8860B]"
            >
              Shop All →
            </Link>
          </div>

          <Suspense
            fallback={
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
                {Array.from({ length: 4 }).map((_, i) => (
                  <div key={i} className="aspect-square animate-pulse rounded-2xl bg-[#F3EFE8]" />
                ))}
              </div>
            }
          >
            <FeaturedProductsSection />
          </Suspense>
        </div>
      </section>

      {/* 5. Quiet Patron Quote */}
      <section className="bg-[#FAF8F5] py-20">
        <div className="mx-auto max-w-3xl px-4 text-center sm:px-6">
          <p className="font-serif text-2xl italic leading-relaxed text-[#1C1917]/85 sm:text-3xl">
            &ldquo;Three generations of our family have trusted Gunvantlal &amp; Sons
            for their uncompromising purity and quiet, honest craftsmanship.&rdquo;
          </p>
          <p className="mt-5 text-[11px] font-medium uppercase tracking-[0.22em] text-[#B8860B]">
            Mehta Family • Surat &amp; Mumbai
          </p>
        </div>
      </section>

      {/* 6. Flagship Salon */}
      <section className="border-t border-[#E8E1D5] bg-white py-20">
        <div className="mx-auto flex max-w-5xl flex-col items-center justify-between gap-8 px-4 text-center sm:px-6 md:flex-row md:text-left">
          <div>
            <p className="text-[11px] font-medium uppercase tracking-[0.24em] text-[#B8860B]">
              Surat Flagship Salon
            </p>
            <h2 className="mt-1 font-serif text-3xl font-medium text-[#1C1917]">
              Ghod Dod Road, Surat
            </h2>
            <p className="mt-2 flex items-center justify-center gap-2 text-sm text-[#1C1917]/70 md:justify-start">
              <MapPin className="h-4 w-4 shrink-0 text-[#B8860B]" />
              104, Heritage Plaza, Athwa, Surat 395007 • Tue–Sun, 11 AM – 8:30 PM
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <BookConsultationButton variant="light" />
            <Link
              href="/about"
              className="rounded-full border border-[#E8E1D5] px-6 py-3.5 text-xs font-medium uppercase tracking-[0.16em] text-[#1C1917] transition hover:border-[#1C1917]"
            >
              Our Heritage
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
