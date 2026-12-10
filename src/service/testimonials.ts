import type { ApiListResponse, Testimonial } from "@/src/types";
import { apiFetch, mediaUrl } from "@/src/lib/api";
import { CACHE_TAGS } from "@/src/lib/cache-tags";
import { htmlToText } from "@/src/lib/html";

/** A testimonial row as the API returns it (written in the admin panel). */
interface ApiTestimonial {
  name: string;
  designation: string | null;
  organization: string | null;
  location: string | null;
  platform: string | null;
  photo_url: string | null;
  rating: number | null;
  message: string;
  status: boolean;
}

/** Approved client reviews. */
export async function getTestimonials(): Promise<ApiListResponse<Testimonial>> {
  const { data } = await apiFetch<ApiTestimonial[]>("/api/testimonial/all", {
    revalidate: 60,
    tags: [CACHE_TAGS.testimonials],
  });
  const reviews = data
    .filter((t) => t.status)
    // The admin panel edits the message in TinyMCE, so it arrives as HTML.
    .map((t) => ({ ...t, message: htmlToText(t.message) }))
    .filter((t) => t.message)
    .map((t) => ({
      quote: t.message,
      author: t.name,
      meta: [t.designation, t.organization, t.location].filter(Boolean).join(", ") || undefined,
      photo: t.photo_url ? mediaUrl(t.photo_url) : undefined,
      rating: t.rating && t.rating >= 1 && t.rating <= 5 ? Math.round(t.rating) : undefined,
      platform: t.platform?.trim() || undefined,
    }));
  return { success: true, data: reviews };
}
