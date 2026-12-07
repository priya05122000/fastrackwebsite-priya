# Fasttrack Metallic: website

Marketing site for **Fasttrack Metallic Ind. L.L.C** (Sharjah, UAE), a precision sheet-metal and
stainless steel fabricator. It is built on the same structure and conventions as the beach hotel site
(`beach-hotel_website`). Content was taken from the old WordPress site, fasttrackmi.com.

## Stack
- Next.js 16 (App Router), React 19, TypeScript
- Tailwind CSS v4, configured in `src/app/globals.css` (`:root` tokens → `@theme inline` → `.type-*` classes)
- GSAP + ScrollTrigger, Lenis smooth scroll, split-type, react-fast-marquee, lucide-react, react-hot-toast
- Fonts: Tenor Sans (display) and Figtree (body), via `next/font/google`

## Commands
```bash
npm run dev      # dev server (Turbopack)
npm run build    # production build (webpack, same as the beach hotel site)
npm run start    # serve the build
npm run lint
npm run images   # re-download old-site images into public/ as WebP (skips existing files)
```

## Structure
```
src/
  app/
    layout.tsx, globals.css, not-found.tsx, robots.ts, sitemap.ts, icon.png
    (site)/                layout.tsx: Lenis > JsonLd, Navbar, main, Footer, FloatingActionButtons
      page.tsx             Home (sections in ./home/components)
      about-us/ products/ products/[slug]/ projects/ blog/ blog/[slug]/ contact-us/
      privacy-policy/ terms-and-conditions/
        each: page.tsx + components/ for page-only sections
  components/
    common/    Section, Heading, Eyebrow, SectionHeader, Button, Reveal (GSAP fade-in), CommonBanner,
               ContactCta, ClientMarquee, ProgressBars, SocialIconLinks, JsonLd, FloatingActionButtons…
    cards/     ProductCard, ProjectCard, BlogCard
    layout/    Navbar, Footer
    ui/        FormField
  data/        all site content (static): site, company, products, projects, clients, blogs
  service/     async getters over src/data, the only thing pages import for content
  lib/         api.ts (apiFetch for a future CMS), cache-tags, seo, site-links, social-links, font, gsap/*
  hooks/  types/
```

## Content and the future CMS
All content lives in `src/data/*.ts`, and pages only read it through `src/service/*`. To move to a CMS:
1. Set `NEXT_PUBLIC_API_URL`.
2. Swap each service body for `apiFetch(...)` with `CACHE_TAGS`. Keep the same signatures.
3. Add the API host to `images.remotePatterns`.
4. Add an `/api/revalidate` route, copied from the beach hotel site.

## Before launch
- [ ] Real project names and details (`src/data/projects.ts`)
- [ ] Review the new product copy (`src/data/products.ts`) and starter blog posts (`src/data/blogs.ts`)
- [ ] Permission to show client logos
- [ ] Replace the watermarked stock photos (`*-copyright` files from the old WordPress theme)
- [ ] Confirm the LinkedIn/YouTube URLs and a WhatsApp number (`src/lib/social-links.ts`, `site-links.ts`)
- [ ] Legal review of the privacy and terms pages
- [ ] Production domain in `NEXT_PUBLIC_SITE_URL`
