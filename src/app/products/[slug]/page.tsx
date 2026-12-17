import { Suspense } from "react";
import { notFound } from "next/navigation";
import { getLiveMetalRates, getProductBySlug } from "@/lib/catalog-service";
import { ProductDetailView } from "@/components/ProductDetailView";

async function ProductLoader({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const [product, rates] = await Promise.all([
    getProductBySlug(slug),
    getLiveMetalRates(),
  ]);

  if (!product) {
    notFound();
  }

  return <ProductDetailView product={product} rates={rates} />;
}

export default function ProductPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-7xl px-4 py-16 text-sm text-[#1C1917]/60">
          Loading piece dossier...
        </div>
      }
    >
      <ProductLoader params={params} />
    </Suspense>
  );
}
