import type { Metadata } from "next";
import { SITE_NAME } from "@/src/data/site";

// Default share image (relative paths resolve against metadataBase).
export const DEFAULT_OG_IMAGE = {
  url: "/home/hero-fabrication.webp",
  width: 1920,
  height: 960,
  alt: "Sparks flying from precision metal fabrication at Fasttrack, Sharjah",
};

// A page's `openGraph` REPLACES the layout's whole `openGraph` object (Next
// doesn't deep-merge it), so pages that set their own `openGraph` must spread
// this in, or they lose og:image, og:site_name, og:locale and og:type.
//   openGraph: { ...baseOpenGraph, title: "...", description: "...", url: "/page" }
export const baseOpenGraph = {
  type: "website",
  locale: "en_AE",
  siteName: SITE_NAME,
  images: [DEFAULT_OG_IMAGE],
} satisfies Metadata["openGraph"];

const BRAND_SUFFIX = " | Fasttrack Metallic"; // added by the layout's title template
const MAX_TITLE = 60;
const MIN_DESCRIPTION = 70;
const MAX_DESCRIPTION = 155;

function cutAtWord(text: string, max: number) {
  if (text.length <= max) return text;
  const cut = text.slice(0, max - 1);
  return `${cut.slice(0, cut.lastIndexOf(" ") > 20 ? cut.lastIndexOf(" ") : cut.length).replace(/[\s,;:|-]+$/, "")}…`;
}

/**
 * Keeps page titles within 60 characters (what search results show). A title that already names the
 * company is used as-is, otherwise the layout adds " | Fasttrack Metallic"; a trailing "| brand" part
 * is dropped, then the text is cut at a word boundary, when it would be too long.
 */
export function fitTitle(title: string): string | { absolute: string } {
  const clean = title.replace(/\s+/g, " ").trim();
  const named = /fast\s*track/i.test(clean);
  const bare = named && clean.includes(" | ") ? clean.slice(0, clean.lastIndexOf(" | ")).trim() : clean;
  if (!named) return clean.length + BRAND_SUFFIX.length <= MAX_TITLE ? clean : { absolute: cutAtWord(clean, MAX_TITLE) };
  if (clean.length <= MAX_TITLE) return { absolute: clean };
  return bare.length + BRAND_SUFFIX.length <= MAX_TITLE ? bare : { absolute: cutAtWord(bare, MAX_TITLE) };
}

/** Meta descriptions read best at 70–155 characters: short ones get the company line, long ones are cut. */
export function fitDescription(description: string) {
  let text = description.replace(/\s+/g, " ").trim();
  if (text.length < MIN_DESCRIPTION) {
    text = `${text.replace(/[.\s]*$/, "")}. Fabricated by Fasttrack Metallic in Sharjah, UAE.`;
  }
  return cutAtWord(text, MAX_DESCRIPTION);
}

/** Page metadata with canonical + Open Graph filled in consistently. */
export function pageMetadata({
  title,
  description,
  path,
  image,
  exact = false,
}: {
  title: string;
  description: string;
  path: string;
  image?: { url: string; alt: string };
  /** Use the title and description exactly as written (no length fitting, no brand suffix added). */
  exact?: boolean;
}): Metadata {
  const fitted = exact ? { absolute: title } : fitTitle(title);
  const shown = typeof fitted === "string" ? fitted : fitted.absolute;
  if (!exact) description = fitDescription(description);
  return {
    title: fitted,
    description,
    alternates: { canonical: path },
    openGraph: {
      ...baseOpenGraph,
      title: shown,
      description,
      url: path,
      ...(image ? { images: [image] } : {}),
    },
  };
}
