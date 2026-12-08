/**
 * Single source of truth for cache tag names, passed as `tags` by the
 * services that read from the API. Pages also refresh on their own every
 * minute (`revalidate: 60`).
 */
export const CACHE_TAGS = {
  products: "products",
  projects: "projects",
  blogs: "blogs",
  clients: "clients",
  testimonials: "testimonials",
} as const;

export type CacheTag = (typeof CACHE_TAGS)[keyof typeof CACHE_TAGS];
