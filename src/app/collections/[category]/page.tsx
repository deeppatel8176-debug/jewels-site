import { Suspense } from "react";
import { getCategories, getLiveMetalRates, getProducts } from "@/lib/catalog-service";
import { CollectionBrowser } from "@/components/CollectionBrowser";

async function CollectionLoader({
  params,
}: {
  params: Promise<{ category: string }>;
}) {
  const { category: categorySlug } = await params;
  const [categories, products, rates] = await Promise.all([
    getCategories(),
    getProducts({ categorySlug }),
    getLiveMetalRates(),
  ]);

  const currentCategory =
    categorySlug === "all"
      ? null
      : categories.find((c) => c.slug === categorySlug) ?? null;

  return (
    <CollectionBrowser
      products={products}
      rates={rates}
      category={currentCategory}
    />
  );
}

export default function CollectionPage({
  params,
}: {
  params: Promise<{ category: string }>;
}) {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-7xl px-4 py-16 text-sm text-[#1C1917]/60">
          Loading curated creations...
        </div>
      }
    >
      <CollectionLoader params={params} />
    </Suspense>
  );
}
