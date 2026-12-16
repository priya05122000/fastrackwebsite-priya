import type { ApiListResponse, BlogPost } from "@/src/types";
import { apiFetch, mediaUrl } from "@/src/lib/api";
import { CACHE_TAGS } from "@/src/lib/cache-tags";
import { cleanHtml } from "@/src/lib/html";

/** A blog row as the API returns it (written in the admin panel). */
interface ApiBlog {
  slug: string;
  title: string;
  sub_title: string;
  image_url: string;
  tags: string[];
  description: string;
  is_published: boolean;
  is_active: boolean;
  meta_title?: string | null;
  meta_description?: string | null;
  published_at: string | null;
  created_at: string | null;
  updated_at: string | null;
  creator?: { name: string } | null;
  updater?: { name: string } | null;
}

const WORDS_PER_MINUTE = 200;

function toPost(b: ApiBlog): BlogPost {
  const words = b.description.replace(/<[^>]*>/g, " ").split(/\s+/).filter(Boolean).length;
  return {
    slug: b.slug,
    title: b.title,
    excerpt: b.sub_title,
    image: { src: mediaUrl(b.image_url), alt: b.title },
    publishedAt: (b.published_at ?? b.created_at ?? "").slice(0, 10),
    updatedAt: b.updated_at?.slice(0, 10),
    readMinutes: Math.max(1, Math.round(words / WORDS_PER_MINUTE)),
    tags: b.tags ?? [],
    author: (b.updater?.name ?? b.creator?.name)?.trim() || undefined,
    contentHtml: cleanHtml(b.description),
    is_published: true,
    metaTitle: b.meta_title?.trim() ?? "",
    metaDescription: b.meta_description?.trim() ?? "",
  };
}

/** Published posts, newest first. */
export async function getBlogList(): Promise<ApiListResponse<BlogPost>> {
  const { data } = await apiFetch<ApiBlog[]>("/api/blog/all", { revalidate: 60, tags: [CACHE_TAGS.blogs] });
  const posts = data
    .filter((b) => b.is_published && b.is_active)
    .map(toPost)
    .sort((a, b) => b.publishedAt.localeCompare(a.publishedAt));
  return { success: true, data: posts };
}

export async function getBlogBySlug(slug: string): Promise<BlogPost | undefined> {
  const { data } = await getBlogList();
  return data.find((b) => b.slug === slug);
}
