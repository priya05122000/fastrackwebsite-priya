import type { ApiListResponse, Testimonial } from "@/src/types";
import { apiFetch } from "@/src/lib/api";
import { CACHE_TAGS } from "@/src/lib/cache-tags";
import { htmlToText } from "@/src/lib/html";

/** A testimonial row as the API returns it (written in the admin panel). */
interface ApiTestimonial {
  name: string;
  designation: string | null;
  organization: string | null;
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
      meta: [t.designation, t.organization].filter(Boolean).join(", ") || undefined,
    }));
  return { success: true, data: reviews };
}
