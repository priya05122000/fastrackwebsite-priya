// Shared content types. Products, projects, blogs, partners and testimonials
// are mapped from the Fastrack API by the files in src/service.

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

/** A product category from the admin panel ("Product categories"). */
export interface ProductCategory {
  id: string;
  slug: string;
  name: string;
}

export interface Product {
  id: string;
  slug: string;
  title: string;
  /** One line for cards and meta descriptions (may be empty). */
  summary: string;
  /** Sanitised HTML written in the admin panel (may be empty). */
  descriptionHtml: string;
  /** Main picture, if one has been uploaded. */
  image?: ImageAsset;
  /** Second picture, if one has been uploaded. */
  secondaryImage?: ImageAsset;
  /** Questions and answers from the admin panel's FAQ field (may be empty). */
  faqs: { question: string; answer: string }[];
  categoryId?: string;
  /** SEO title set in the admin panel (may be empty: the product title is used). */
  metaTitle: string;
  /** SEO description set in the admin panel (may be empty: the summary is used). */
  metaDescription: string;
}

/** A project category from the admin panel ("Project categories"). */
export interface ProjectCategory {
  id: string;
  slug: string;
  name: string;
}

export interface Project {
  id: string;
  slug: string;
  title: string;
  /** Name of the project category ("" if it has none). */
  category: string;
  categoryId?: string;
  /** Short note for cards and meta descriptions (may be empty). */
  summary: string;
  /** Sanitised HTML written in the admin panel (may be empty). */
  descriptionHtml: string;
  image?: ImageAsset;
  location?: string;
  /** SEO title set in the admin panel (empty: the project title is used). */
  metaTitle?: string;
  /** SEO description set in the admin panel (empty: the summary is used). */
  metaDescription?: string;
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
  /** SEO title set in the admin panel (empty: the post title is used). */
  metaTitle?: string;
  /** SEO description set in the admin panel (empty: the excerpt is used). */
  metaDescription?: string;
}

export interface Client {
  name: string;
  logo: string;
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
  /** Optional extra line: designation, organization, location. */
  meta?: string;
  /** Reviewer photo, if uploaded. */
  photo?: string;
  /** Star rating 1–5, if given. */
  rating?: number;
  /** Where the review was posted, e.g. "Google". */
  platform?: string;
}
