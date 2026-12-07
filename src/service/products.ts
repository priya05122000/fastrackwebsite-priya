import type { ApiListResponse, Product } from "@/src/types";
import { PRODUCTS } from "@/src/data/products";

// Static today. To move to a CMS, swap the body for e.g.
//   apiFetch<ApiListResponse<Product>>("/api/products", { revalidate: 300, tags: [CACHE_TAGS.products] })
// and keep the signature, so pages don't change.

export async function getProducts(): Promise<ApiListResponse<Product>> {
  return { success: true, data: PRODUCTS };
}

export async function getProductBySlug(slug: string): Promise<Product | undefined> {
  return PRODUCTS.find((p) => p.slug === slug);
}
