import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Check } from "lucide-react";
import CommonBanner from "@/src/components/common/CommonBanner";
import Section from "@/src/components/common/Section";
import Eyebrow from "@/src/components/common/Eyebrow";
import Button from "@/src/components/common/Button";
import Reveal from "@/src/components/common/Reveal";
import ProductCard from "@/src/components/cards/ProductCard";
import { getProductBySlug, getProducts } from "@/src/service/products";
import { INDUSTRIES } from "@/src/data/company";
import { pageMetadata } from "@/src/lib/seo";
import { ENQUIRY_HREF } from "@/src/lib/site-links";

// Only the known product slugs exist; anything else is a 404.
export const dynamicParams = false;

export async function generateStaticParams() {
  const { data } = await getProducts();
  return data.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/products/[slug]">) {
  const { slug } = await params;
  const product = await getProductBySlug(slug);
  if (!product) return {};
  return pageMetadata({
    title: product.title,
    description: product.summary,
    path: `/products/${product.slug}`,
    image: { url: product.image.src, alt: product.image.alt },
  });
}

export default async function ProductPage({ params }: PageProps<"/products/[slug]">) {
  const { slug } = await params;
  const [product, { data: all }] = await Promise.all([getProductBySlug(slug), getProducts()]);
  if (!product) notFound();

  const index = all.findIndex((p) => p.slug === product.slug);
  const others = all.filter((p) => p.slug !== product.slug).slice(0, 3);
  const industries = INDUSTRIES.filter((i) => product.industries.includes(i.slug));

  return (
    <>
      <CommonBanner
        eyebrow={`Product range ${String(index + 1).padStart(2, "0")}`}
        title={product.title}
        intro={product.summary}
        image={product.image.src}
        breadcrumbs={[{ label: "Products", href: "/products" }, { label: product.title }]}
      />

      <Section spacing="default">
        <div className="grid gap-14 lg:grid-cols-[1.2fr_1fr] lg:gap-20">
          <Reveal className="flex flex-col gap-6" childrenMode stagger={0.08}>
            <Eyebrow>Overview</Eyebrow>
            {product.description.map((para) => (
              <p key={para} className="type-body-lg text-gray first-of-type:text-charcoal">
                {para}
              </p>
            ))}
            <div className="grid gap-8 border-t border-line pt-8 sm:grid-cols-2">
              <div>
                <h2 className="type-h5 uppercase tracking-[0.04em]! mb-4">Key features</h2>
                <ul className="flex flex-col gap-3">
                  {product.features.map((f) => (
                    <li key={f} className="type-body-sm flex gap-3 text-gray">
                      <Check aria-hidden size={18} className="mt-0.5 shrink-0 text-accent" />
                      {f}
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h2 className="type-h5 uppercase tracking-[0.04em]! mb-4">Typical applications</h2>
                <ul className="flex flex-col gap-3">
                  {product.applications.map((a) => (
                    <li key={a} className="type-body-sm flex gap-3 text-gray">
                      <span aria-hidden className="mt-2.5 h-px w-3 shrink-0 bg-accent" />
                      {a}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </Reveal>

          <Reveal className="flex flex-col gap-6 lg:sticky lg:top-28 lg:self-start">
            <div className="relative aspect-4/3 overflow-hidden clip-corner">
              <Image src={product.image.src} alt={product.image.alt} fill sizes="(min-width: 1024px) 40vw, 100vw" className="object-cover" />
            </div>
            <div className="flex flex-col gap-5 bg-primary p-8 text-white">
              <p className="type-h4 uppercase tracking-[0.04em]!">Get a quote for this range</p>
              <p className="type-body-sm text-white/70">
                Share your layout, drawings or measurements and we&apos;ll come back with options and a quote.
              </p>
              <Button href={`${ENQUIRY_HREF.split("#")[0]}?product=${product.slug}#enquiry`} variant="light">Request a quote</Button>
              {industries.length > 0 && (
                <div className="border-t border-white/10 pt-5">
                  <p className="type-label mb-3 text-white/60">Industries served</p>
                  <ul className="flex flex-wrap gap-2">
                    {industries.map((i) => (
                      <li key={i.slug} className="type-label border border-white/15 px-3 py-1.5 text-white/85">
                        {i.title}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </Reveal>
        </div>
      </Section>

      <div className="bg-surface section-y">
        <Section>
          <div className="mb-12 flex items-end justify-between gap-6">
            <h2 className="type-display-sm uppercase tracking-[0.04em]!">Other product ranges</h2>
            <Link href="/products" className="type-label text-accent hover:underline underline-offset-4">All products</Link>
          </div>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {others.map((p) => (
              <ProductCard key={p.slug} product={p} index={all.indexOf(p)} />
            ))}
          </div>
        </Section>
      </div>

    </>
  );
}
