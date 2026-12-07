import type { ApiListResponse, BlogPost } from "@/src/types";
import { BLOGS } from "@/src/data/blogs";

// Static today; see service/products.ts for how to switch to apiFetch.

/** Published posts, newest first. */
export async function getBlogList(): Promise<ApiListResponse<BlogPost>> {
  const data = BLOGS.filter((b) => b.is_published).sort((a, b) =>
    b.publishedAt.localeCompare(a.publishedAt)
  );
  return { success: true, data };
}

export async function getBlogBySlug(slug: string): Promise<BlogPost | undefined> {
  return BLOGS.find((b) => b.slug === slug && b.is_published);
}
