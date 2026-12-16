import type { ApiListResponse, ImageAsset, Product, ProductCategory } from "@/src/types";
import { apiFetch, mediaUrl } from "@/src/lib/api";
import { CACHE_TAGS } from "@/src/lib/cache-tags";
import { cleanHtml } from "@/src/lib/html";

/** A product row as the API returns it (the admin panel's "Products"). */
interface ApiProduct {
  id: string;
  title: string;
  slug: string;
  sub_title: string | null;
  description: string | null;
  primary_image_url: string | null;
  secondary_image_url: string | null;
  faqs?: { question?: string; answer?: string }[] | null;
  category_id: string | null;
  active: boolean | null;
  meta_title?: string | null;
  meta_description?: string | null;
}

interface ApiCategory {
  id: string;
  name: string;
  slug: string;
}

function picture(path: string | null | undefined, alt: string): ImageAsset | undefined {
  return path ? { src: mediaUrl(path), alt } : undefined;
}

function toProduct(p: ApiProduct): Product {
  return {
    id: p.id,
    slug: p.slug,
    title: p.title,
    summary: p.sub_title?.trim() ?? "",
    descriptionHtml: cleanHtml(p.description),
    image: picture(p.primary_image_url, p.title),
    secondaryImage: picture(p.secondary_image_url, p.title),
    faqs: (p.faqs ?? [])
      .map((f) => ({ question: f.question?.trim() ?? "", answer: f.answer?.trim() ?? "" }))
      .filter((f) => f.question && f.answer),
    categoryId: p.category_id ?? undefined,
    metaTitle: p.meta_title?.trim() ?? "",
    metaDescription: p.meta_description?.trim() ?? "",
  };
}

/** Live products, in the order the API returns them (newest first). */
export async function getProducts(): Promise<ApiListResponse<Product>> {
  const { data } = await apiFetch<ApiProduct[]>("/api/product/all", {
    revalidate: 60,
    tags: [CACHE_TAGS.products],
  });
  return { success: true, data: data.filter((p) => p.active !== false).map(toProduct) };
}

export async function getProductBySlug(slug: string): Promise<Product | undefined> {
  const { data } = await getProducts();
  return data.find((p) => p.slug === slug);
}

export async function getProductCategories(): Promise<ApiListResponse<ProductCategory>> {
  const { data } = await apiFetch<ApiCategory[]>("/api/category/all", {
    revalidate: 60,
    tags: [CACHE_TAGS.products],
  });
  return { success: true, data: data.map((c) => ({ id: c.id, slug: c.slug, name: c.name })) };
}
