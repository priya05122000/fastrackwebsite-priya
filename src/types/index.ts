// Shared content types. Today they describe the static data in src/data;
// keep them in step with the CMS API's shape when content moves there
// (same ApiListResponse/ApiSingleResponse envelope as the beach hotel site).

export interface ApiListResponse<T> {
  success: boolean;
  data: T[];
}

export interface ApiSingleResponse<T> {
  success: boolean;
  data: T;
}

export interface ImageAsset {
  src: string;
  alt: string;
}

export interface Product {
  slug: string;
  title: string;
  /** One line for cards and meta descriptions. */
  summary: string;
  /** Paragraphs for the detail page. */
  description: string[];
  image: ImageAsset;
  features: string[];
  applications: string[];
  /** Industries (by slug) this range serves. */
  industries: string[];
}

export type ProjectCategory =
  | "Architecture"
  | "Food"
  | "Healthcare"
  | "Hotels & Restaurant"
  | "Retail";

export interface Project {
  slug: string;
  title: string;
  category: ProjectCategory;
  summary: string;
  image: ImageAsset;
  /** Paragraphs for the detail page. */
  description: string[];
  /** Items of work delivered. */
  scope: string[];
  /** Main material, e.g. "Stainless steel". */
  material: string;
  /** Slug of the product range this work belongs to, if any. */
  product?: string;
}

export interface BlogPost {
  slug: string;
  title: string;
  excerpt: string;
  image: ImageAsset;
  /** ISO date (YYYY-MM-DD). */
  publishedAt: string;
  updatedAt?: string;
  author?: string;
  readMinutes: number;
  tags: string[];
  /** Trusted, hand-written HTML rendered inside `.blog-content`. */
  contentHtml: string;
  /** Drafts are hidden from the blog list, detail pages and sitemap. */
  is_published: boolean;
}

export interface Client {
  name: string;
  logo: string;
}

export interface Industry {
  slug: string;
  title: string;
  description: string;
}

export interface Equipment {
  title: string;
  description: string;
  image: ImageAsset;
}

export interface Leader {
  name: string;
  role: string;
}

export interface Testimonial {
  quote: string;
  /** Person and/or company, e.g. "Operations Manager, Spinneys". */
  author?: string;
  /** Optional extra line, e.g. the year or project. */
  meta?: string;
}
