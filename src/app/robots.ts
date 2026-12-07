import type { MetadataRoute } from "next";
import { SITE_URL } from "@/src/lib/site-links";

// A crawler that matches a named group ignores the `*` group entirely, so the
// named groups repeat these rather than inheriting them.
const DISALLOW = ["/api/"];

const ALLOWED_BOTS = [
  "OAI-SearchBot", "ChatGPT-User", "GPTBot",
  "ClaudeBot", "Claude-SearchBot", "Claude-User",
  "PerplexityBot", "Perplexity-User",
  "Google-Extended", "Applebot-Extended",
  "Bingbot", "Amazonbot", "Meta-ExternalAgent", "DuckAssistBot", "CCBot",
];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      { userAgent: ALLOWED_BOTS, allow: "/", disallow: DISALLOW },
      { userAgent: "*", allow: "/", disallow: DISALLOW },
    ],
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}
