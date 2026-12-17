import { DEFAULT_METAL_RATES, SEED_CATEGORIES, SEED_PRODUCTS } from "@/lib/catalog-data";
import { createServerSupabase } from "@/lib/supabase/server";
import type { Category, MetalRate, Product } from "@/types/jewellery";

export async function getLiveMetalRates(): Promise<MetalRate[]> {
  try {
    const supabase = await createServerSupabase();
    if (!supabase) return DEFAULT_METAL_RATES;

    const { data, error } = await supabase
      .from("metal_rates")
      .select("id, metal_key, rate_per_gram, auto_recalculate, updated_at");

    if (error || !data || data.length === 0) {
      return DEFAULT_METAL_RATES;
    }

    return data as MetalRate[];
  } catch {
    return DEFAULT_METAL_RATES;
  }
}

export async function getCategories(): Promise<Category[]> {
  try {
    const supabase = await createServerSupabase();
    if (!supabase) return SEED_CATEGORIES;

    const { data, error } = await supabase
      .from("categories")
      .select("*")
      .order("display_order", { ascending: true });

    if (error || !data || data.length === 0) {
      return SEED_CATEGORIES;
    }

    return data as Category[];
  } catch {
    return SEED_CATEGORIES;
  }
}

export async function getProducts(options?: {
  categorySlug?: string;
  featuredOnly?: boolean;
}): Promise<Product[]> {
  try {
    const supabase = await createServerSupabase();
    if (!supabase) {
      let list = SEED_PRODUCTS.filter((p) => p.is_active);
      if (options?.categorySlug && options.categorySlug !== "all") {
        list = list.filter((p) => p.category_slug === options.categorySlug);
      }
      if (options?.featuredOnly) {
        list = list.filter((p) => p.is_featured);
      }
      return list;
    }

    let query = supabase
      .from("products")
      .select(
        `
        *,
        categories:category_id (slug, name),
        variants:product_variants (*),
        media:product_media (*)
      `
      )
      .eq("is_active", true)
      .order("created_at", { ascending: false });

    if (options?.featuredOnly) {
      query = query.eq("is_featured", true);
    }

    const { data, error } = await query;
    if (error || !data || data.length === 0) {
      let list = SEED_PRODUCTS.filter((p) => p.is_active);
      if (options?.categorySlug && options.categorySlug !== "all") {
        list = list.filter((p) => p.category_slug === options.categorySlug);
      }
      if (options?.featuredOnly) {
        list = list.filter((p) => p.is_featured);
      }
      return list;
    }

    const mapped: Product[] = data.map((row: Record<string, unknown>) => {
      const cat = row.categories as { slug?: string; name?: string } | null;
      return {
        ...(row as unknown as Product),
        category_slug: cat?.slug,
        category_name: cat?.name,
        variants: ((row.variants as Product["variants"]) ?? []).sort((a, b) =>
          a.sku.localeCompare(b.sku)
        ),
        media: ((row.media as Product["media"]) ?? []).sort(
          (a, b) => a.sort_order - b.sort_order
        ),
      };
    });

    if (options?.categorySlug && options.categorySlug !== "all") {
      return mapped.filter((p) => p.category_slug === options.categorySlug);
    }

    return mapped;
  } catch {
    return SEED_PRODUCTS;
  }
}

export async function getProductBySlug(slug: string): Promise<Product | null> {
  const all = await getProducts();
  return all.find((p) => p.slug === slug) ?? null;
}
