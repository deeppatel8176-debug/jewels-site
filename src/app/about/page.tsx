import Link from "next/link";
import { Award, Gem, MapPin, ShieldCheck } from "lucide-react";
import { BookConsultationButton } from "@/components/BookConsultationButton";

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-14 sm:px-6 lg:px-8">
      <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#B8860B]">
        Our Surat Legacy • Est. 1968
      </p>
      <h1 className="mt-2 font-serif text-4xl font-semibold text-[#1C1917] sm:text-5xl">
        Three Generations of Purity &amp; Trust in Surat
      </h1>
      <p className="mt-5 text-base leading-relaxed text-[#1C1917]/80">
        Founded in 1968 by Shri Gunvantlal Zaveri in Surat&apos;s historic
        goldsmith quarter, Gunvantlal &amp; Sons has grown from a bespoke family
        atelier into one of Gujarat&apos;s most respected heritage jewellers.
        What began with a single weighing scale and an unwavering promise of
        honest gold purity now serves families across India and the global
        Gujarati diaspora.
      </p>

      <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
        <div className="border border-[#E6DFD3] bg-white p-6">
          <ShieldCheck className="h-7 w-7 text-[#064E3B]" />
          <h2 className="mt-3 font-serif text-2xl font-semibold text-[#1C1917]">
            100% BIS HUID Purity
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-[#1C1917]/70">
            Every 22K (916) and 18K (750) ornament is laser-etched with a unique
            6-digit BIS HUID code, verifiable on the official BIS Care app.
          </p>
        </div>
        <div className="border border-[#E6DFD3] bg-white p-6">
          <Gem className="h-7 w-7 text-[#B8860B]" />
          <h2 className="mt-3 font-serif text-2xl font-semibold text-[#1C1917]">
            Surat-Cut Diamonds
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-[#1C1917]/70">
            Being headquartered in the world&apos;s diamond cutting capital allows
            us to hand-select VVS-EF natural diamonds directly from master
            sightholders with IGI &amp; GIA dossiers.
          </p>
        </div>
        <div className="border border-[#E6DFD3] bg-white p-6">
          <Award className="h-7 w-7 text-[#064E3B]" />
          <h2 className="mt-3 font-serif text-2xl font-semibold text-[#1C1917]">
            Artisan Karigari
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-[#1C1917]/70">
            Our Rajwadi haars, jadau chokers, and temple kadas are handcrafted by
            third-generation karigars who preserve heirloom techniques.
          </p>
        </div>
      </div>

      <div className="mt-12 border border-[#E6DFD3] bg-white p-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-center">
          <div>
            <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#B8860B]">
              <MapPin className="h-4 w-4" />
              Ghod Dod Road, Surat
            </p>
            <h3 className="mt-1 font-serif text-2xl font-semibold text-[#1C1917]">
              Experience Our Bridal Salon in Person or Online
            </h3>
            <p className="mt-1 text-sm text-[#1C1917]/70">
              104, Heritage Plaza, Ghod Dod Road, Athwa, Surat, Gujarat 395007
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <BookConsultationButton variant="light" />
            <Link
              href="/collections/all"
              className="border border-[#E6DFD3] px-5 py-3.5 text-xs font-semibold uppercase tracking-wider text-[#1C1917] hover:border-[#1C1917]"
            >
              Explore Catalog
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
