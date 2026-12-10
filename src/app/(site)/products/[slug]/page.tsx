import TextLink from "@/src/components/common/TextLink";
import { notFound } from "next/navigation";
import CommonBanner from "@/src/components/common/CommonBanner";
import Section from "@/src/components/common/Section";
import Eyebrow from "@/src/components/common/Eyebrow";
import Button from "@/src/components/common/Button";
import Reveal from "@/src/components/common/Reveal";
import ProductCard from "@/src/components/cards/ProductCard";
import { getProductBySlug, getProducts } from "@/src/service/products";
import MediaImage from "@/src/components/common/MediaImage";
import { excerpt, isBlankHtml } from "@/src/lib/html";
import { pageMetadata } from "@/src/lib/seo";
import { ENQUIRY_HREF } from "@/src/lib/site-links";

// Products added in the admin panel later are rendered on first visit (and cached for a minute);
// an unknown slug is a 404.
export async function generateStaticParams() {
  const { data } = await getProducts().catch(() => ({ data: [] }));
  return data.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/products/[slug]">) {
  const { slug } = await params;
  const product = await getProductBySlug(slug);
  if (!product) return {};
  return pageMetadata({
    title: product.metaTitle || product.title,
    description:
      product.metaDescription ||
      product.summary ||
      excerpt(product.descriptionHtml) ||
      `${product.title}, fabricated to order by Fasttrack Metallic in Sharjah, UAE.`,
    path: `/products/${product.slug}`,
    exact: Boolean(product.metaTitle && product.metaDescription),
    image: product.image ? { url: product.image.src, alt: product.image.alt } : undefined,
  });
}

export default async function ProductPage({ params }: PageProps<"/products/[slug]">) {
  const { slug } = await params;
  const [product, { data: all }] = await Promise.all([getProductBySlug(slug), getProducts()]);
  if (!product) notFound();
  const index = all.findIndex((p) => p.slug === product.slug);
  const others = all.filter((p) => p.slug !== product.slug).slice(0, 3);
  const hasDescription = !isBlankHtml(product.descriptionHtml);

  return (
    <>
      <CommonBanner
        eyebrow={`Product range ${String(index + 1).padStart(2, "0")}`}
        title={product.title}
        intro={product.summary || undefined}
        image="/common/banner-detail.webp"
        breadcrumbs={[{ label: "Products", href: "/products" }, { label: product.title }]}
      />

      <Section spacing="default">
        <div className="grid gap-14 lg:grid-cols-[1.2fr_1fr] lg:gap-20">
          <Reveal className="flex flex-col gap-6" childrenMode stagger={0.08}>
            <Eyebrow>Overview</Eyebrow>
            {hasDescription ? (
              <div className="blog-content" dangerouslySetInnerHTML={{ __html: product.descriptionHtml }} />
            ) : (
              <p className="type-body-lg text-gray">
                Contact us for the specification, sizes and finishes available for this range.
              </p>
            )}
          </Reveal>

          <Reveal className="flex flex-col gap-6">
            {product.image && (
              <div className="relative aspect-4/3 overflow-hidden bg-catalogue clip-corner">
                <div className="absolute inset-6">
                  <MediaImage src={product.image.src} alt={product.image.alt} fill sizes="(min-width: 1024px) 40vw, 100vw" className="object-contain" />
                </div>
              </div>
            )}
            <div className="flex flex-col gap-5 bg-primary p-8 text-white">
              <p className="type-h4 uppercase tracking-[0.04em]!">Get a quote for this range</p>
              <p className="type-body-sm text-white/70">
                Share your layout, drawings or measurements and we&apos;ll come back with options and a quote.
              </p>
              <Button href={`${ENQUIRY_HREF.split("#")[0]}?product=${product.slug}#enquiry`} variant="light" className="self-start">Request a quote</Button>
            </div>
          </Reveal>
        </div>
      </Section>

      {others.length > 0 && (
        <Section spacing="default" className="bg-surface">
          <div className="mb-10 flex items-end justify-between gap-6">
            <h2 className="type-display-sm uppercase tracking-[0.04em]!">Other product ranges</h2>
            <TextLink href="/products" className="shrink-0">All products</TextLink>
          </div>
          <ul className="grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
            {others.map((p) => (
              <li key={p.slug}>
                <ProductCard product={p} index={all.indexOf(p)} />
              </li>
            ))}
          </ul>
        </Section>
      )}

    </>
  );
}
