import TextLink from "@/src/components/common/TextLink";
import { notFound } from "next/navigation";
import Breadcrumbs from "@/src/components/common/Breadcrumbs";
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
      {/* Catalogue layout: large product picture beside the title, description and quote panel. */}
      <Section className="page-top pb-16 lg:pb-24">
        <Breadcrumbs crumbs={[{ label: "Products", href: "/products" }, { label: product.title }]} className="mb-8" />
        <div className="grid gap-10 lg:grid-cols-12 lg:items-start lg:gap-16">
          <div className="flex flex-col gap-6 lg:sticky lg:top-28 lg:col-span-7">
            <div className="relative aspect-square overflow-hidden bg-catalogue clip-corner sm:aspect-4/3">
              {product.image && (
                <div className="absolute inset-8">
                  <MediaImage
                    src={product.image.src}
                    alt={product.image.alt}
                    fill
                    priority
                    sizes="(min-width: 1024px) 56vw, 100vw"
                    className="object-contain"
                  />
                </div>
              )}
            </div>
            <div className="flex flex-col gap-5 bg-primary p-8 text-white">
              <p className="type-h4 capitalize tracking-[0.07em]!">Get a quote for this range</p>
              <p className="type-body-sm text-white/70">
                Share your layout, drawings or measurements and we&apos;ll come back with options and a quote.
              </p>
              <Button href={`${ENQUIRY_HREF.split("#")[0]}?product=${product.slug}#enquiry`} variant="light" className="self-start">Request a quote</Button>
            </div>
          </div>

          <Reveal className="flex flex-col gap-6 lg:col-span-5" childrenMode stagger={0.08}>
            <Eyebrow>{`Product range ${String(index + 1).padStart(2, "0")}`}</Eyebrow>
            <h1 className="type-display-md capitalize tracking-[0.07em]!">{product.title}</h1>
            {product.summary && <p className="type-body-lg text-gray">{product.summary}</p>}
            {hasDescription ? (
              <div className="blog-content" dangerouslySetInnerHTML={{ __html: product.descriptionHtml }} />
            ) : (
              <p className="type-body text-gray">
                Contact us for the specification, sizes and finishes available for this range.
              </p>
            )}
          </Reveal>
        </div>
      </Section>

      {others.length > 0 && (
        <Section spacing="default" className="bg-surface">
          <div className="mb-10 flex items-end justify-between gap-6">
            <div>
              <Eyebrow>More from our range</Eyebrow>
              <h2 className="type-display-sm capitalize tracking-[0.07em]! mt-4">Other product ranges</h2>
            </div>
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
