import { NextResponse } from "next/server";
import { getCategories, getProducts } from "@/lib/catalog-service";

export async function GET() {
  const baseUrl =
    process.env.NEXT_PUBLIC_SITE_URL ?? "https://gunvantlalandsons.in";

  const [categories, products] = await Promise.all([
    getCategories(),
    getProducts(),
  ]);

  const staticPaths = [
    "",
    "/about",
    "/collections/all",
    "/policies/lifetime-exchange",
    "/policies/insured-shipping",
    "/policies/privacy",
    "/policies/terms",
  ];

  const urls = [
    ...staticPaths.map((p) => `${baseUrl}${p}`),
    ...categories.map((c) => `${baseUrl}/collections/${c.slug}`),
    ...products.map((p) => `${baseUrl}/products/${p.slug}`),
  ];

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls
  .map(
    (url) => `  <url>
    <loc>${url}</loc>
    <changefreq>daily</changefreq>
  </url>`
  )
  .join("\n")}
</urlset>`;

  return new NextResponse(xml, {
    headers: {
      "Content-Type": "application/xml; charset=utf-8",
      "Cache-Control": "public, s-maxage=3600, stale-while-revalidate=86400",
    },
  });
}
