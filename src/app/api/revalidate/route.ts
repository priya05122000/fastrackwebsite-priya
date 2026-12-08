import { timingSafeEqual } from "node:crypto";
import { revalidateTag } from "next/cache";
import { CACHE_TAGS } from "@/src/lib/cache-tags";

const TAGS = new Set<string>(Object.values(CACHE_TAGS));

function sameSecret(given: string | null): boolean {
  const expected = process.env.REVALIDATE_SECRET;
  if (!expected || !given) return false;
  const a = Buffer.from(given);
  const b = Buffer.from(expected);
  return a.length === b.length && timingSafeEqual(a, b);
}

/**
 * Called by the Fastrack API after the admin panel creates, edits or deletes content.
 * Body: { "tag": "products" | "projects" | "blogs" | "clients" | "testimonials" }.
 */
export async function POST(request: Request) {
  if (!sameSecret(request.headers.get("x-revalidate-secret"))) {
    return Response.json({ ok: false }, { status: 401 });
  }
  const { tag } = (await request.json().catch(() => ({}))) as { tag?: string };
  if (!tag || !TAGS.has(tag)) {
    return Response.json({ ok: false, message: "Unknown tag" }, { status: 400 });
  }
  revalidateTag(tag, { expire: 0 });
  return Response.json({ ok: true, tag });
}
