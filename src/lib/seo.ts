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

/** Page metadata with canonical + Open Graph filled in consistently. */
export function pageMetadata({
  title,
  description,
  path,
  image,
}: {
  title: string;
  description: string;
  path: string;
  image?: { url: string; alt: string };
}): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      ...baseOpenGraph,
      title,
      description,
      url: path,
      ...(image ? { images: [image] } : {}),
    },
  };
}
