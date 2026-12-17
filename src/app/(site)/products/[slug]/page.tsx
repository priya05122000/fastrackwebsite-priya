import TextLink from "@/src/components/common/TextLink";
import { notFound } from "next/navigation";
import { MessagesSquare, Plus } from "lucide-react";
import Breadcrumbs from "@/src/components/common/Breadcrumbs";
import Section from "@/src/components/common/Section";
import SectionDecor from "@/src/components/common/SectionDecor";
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
      {/* Hero: title, summary and quote button beside the picture; then the overview and a quote band. */}
      <Section className="page-top pb-12 lg:pb-16">
        <Breadcrumbs crumbs={[{ label: "Products", href: "/products" }, { label: product.title }]} className="mb-8" />
        <div className="grid gap-10 lg:grid-cols-2 lg:items-center lg:gap-16">
          <Reveal className="flex flex-col gap-6" childrenMode stagger={0.08}>
            <Eyebrow>{`Product range ${String(index + 1).padStart(2, "0")}`}</Eyebrow>
            <h1 className="type-display-md capitalize tracking-[0.07em]!">{product.title}</h1>
            {product.summary && <p className="type-body-lg text-gray">{product.summary}</p>}
            <Button href={`${ENQUIRY_HREF.split("#")[0]}?product=${product.slug}#enquiry`} className="mt-2 self-start">Request a quote</Button>
          </Reveal>
          <div className="relative aspect-4/3 overflow-hidden bg-catalogue clip-corner">
            {product.image && (
              <div className="absolute inset-8">
                <MediaImage
                  src={product.image.src}
                  alt={product.image.alt}
                  fill
                  priority
                  sizes="(min-width: 1024px) 50vw, 100vw"
                  className="object-contain"
                />
              </div>
            )}
          </div>
        </div>
      </Section>

      <Section spacing="default" className="bg-surface">
        <SectionDecor side="right" />
        {hasDescription ? (
          <div className="blog-content" dangerouslySetInnerHTML={{ __html: product.descriptionHtml }} />
        ) : (
          <p className="type-body text-gray">
            Contact us for the specification, sizes and finishes available for this range.
          </p>
        )}
      </Section>

      <section className="bg-primary text-white">
        <Section spacing="default">
          <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between md:gap-12">
            <div className="flex max-w-2xl flex-col gap-3">
              <p className="type-h3 capitalize tracking-[0.07em]!">Get a quote for this range</p>
              <p className="type-body text-white/70">
                Share your layout, drawings or measurements and we&apos;ll come back with options and a quote.
              </p>
            </div>
            <Button href={`${ENQUIRY_HREF.split("#")[0]}?product=${product.slug}#enquiry`} variant="light" className="self-start md:self-auto">Request a quote</Button>
          </div>
        </Section>
      </section>

      {product.faqs.length > 0 && (
        <Section spacing="default">
          <SectionDecor side="left" />
          <div className="mx-auto mb-12 flex max-w-2xl flex-col items-center gap-4 text-center">
            <Eyebrow>FAQ</Eyebrow>
            <h2 className="type-display-sm capitalize tracking-[0.07em]!">Frequently asked questions</h2>
          </div>
          <div className="grid gap-6 lg:grid-cols-12 lg:items-start">
            <div className="flex flex-col items-center gap-6 bg-linear-to-br from-primary to-[#2f6bd6] p-8 text-center text-white lg:col-span-4 lg:min-h-96 lg:justify-center">
              <MessagesSquare aria-hidden size={48} strokeWidth={1.5} />
              <p className="type-h4 capitalize tracking-[0.07em]!">Do you have more questions?</p>
              <p className="type-body-sm text-white/80">
                Share your requirements and our team will help with answers, guidance and a quote.
              </p>
              <Button href={`${ENQUIRY_HREF.split("#")[0]}?product=${product.slug}#enquiry`} variant="light">Send an enquiry</Button>
            </div>
            <div className="flex flex-col gap-3 lg:col-span-8">
              {product.faqs.map((f, i) => (
                <details key={f.question} open={i === 0} className="group bg-surface p-5 transition-colors open:bg-primary/5">
                  <summary className="type-h5 flex cursor-pointer list-none items-center justify-between gap-6 [&::-webkit-details-marker]:hidden">
                    {f.question}
                    <Plus aria-hidden size={18} className="shrink-0 text-primary transition-transform group-open:rotate-45" />
                  </summary>
                  <p className="type-body-sm mt-3 whitespace-pre-line text-gray">{f.answer}</p>
                </details>
              ))}
            </div>
          </div>
        </Section>
      )}

      {others.length > 0 && (
        <Section spacing="default" className="bg-surface">
          <div className="mb-10 flex items-end justify-between gap-6">
            <div>
              <Eyebrow>More from our range</Eyebrow>
              <h2 className="type-display-sm capitalize tracking-[0.07em]! mt-4">Other product ranges</h2>
            </div>
            <TextLink href="/products" className="shrink-0">All products</TextLink>
          </div>
          <ul className="grid pt-px pl-px sm:grid-cols-2 lg:grid-cols-3 [&>*]:-mt-px [&>*]:-ml-px">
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
