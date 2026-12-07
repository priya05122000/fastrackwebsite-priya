import type { MetadataRoute } from "next";
import { SITE_URL } from "@/src/lib/site-links";
import { getProducts } from "@/src/service/products";
import { getProjects } from "@/src/service/projects";

const STATIC_ROUTES: MetadataRoute.Sitemap = [
  { url: `${SITE_URL}/`, changeFrequency: "monthly", priority: 1 },
  { url: `${SITE_URL}/about-us`, changeFrequency: "yearly", priority: 0.8 },
  { url: `${SITE_URL}/products`, changeFrequency: "monthly", priority: 0.9 },
  { url: `${SITE_URL}/contact-us`, changeFrequency: "yearly", priority: 0.7 },
  { url: `${SITE_URL}/privacy-policy`, changeFrequency: "yearly", priority: 0.2 },
  { url: `${SITE_URL}/terms-and-conditions`, changeFrequency: "yearly", priority: 0.2 },
];

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [{ data: products }, { data: projects }] = await Promise.all([getProducts(), getProjects()]);

  const productRoutes: MetadataRoute.Sitemap = products.map((p) => ({
    url: `${SITE_URL}/products/${p.slug}`,
    changeFrequency: "monthly",
    priority: 0.8,
  }));

  const projectRoutes: MetadataRoute.Sitemap = projects.map((p) => ({
    url: `${SITE_URL}/projects/${p.slug}`,
    changeFrequency: "yearly",
    priority: 0.6,
  }));

  return [...STATIC_ROUTES, ...productRoutes, ...projectRoutes];
}
