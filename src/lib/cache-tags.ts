/**
 * Single source of truth for cache tag names. Unused while content is
 * static; once src/service switches to apiFetch(), pass these as `tags`
 * and add an /api/revalidate route (see the beach hotel site) so the CMS
 * can refresh pages on save.
 */
export const CACHE_TAGS = {
  products: "products",
  projects: "projects",
  blogs: "blogs",
  clients: "clients",
} as const;

export type CacheTag = (typeof CACHE_TAGS)[keyof typeof CACHE_TAGS];
