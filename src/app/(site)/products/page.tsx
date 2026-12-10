import Section from "@/src/components/common/Section";
import Eyebrow from "@/src/components/common/Eyebrow";
import Reveal from "@/src/components/common/Reveal";
import ProductGrid from "./components/ProductGrid";
import { getProductCategories, getProducts } from "@/src/service/products";
import { pageMetadata } from "@/src/lib/seo";

export const metadata = pageMetadata({
  title: "Products",
  description:
    "Stainless steel hotel and restaurant furniture, storage shelving, food industry equipment, retail displays and healthcare furniture, fabricated to order in Sharjah, UAE.",
  path: "/products",
});

export default async function ProductsPage() {
  const [{ data: products }, { data: categories }] = await Promise.all([getProducts(), getProductCategories()]);

  return (
    <>
      {/* Intro */}
      <Section className="page-top pb-12 lg:pb-16">
        <Reveal className="flex flex-col gap-4" childrenMode stagger={0.08}>
          <Eyebrow>What we offer</Eyebrow>
          <h1 className="type-display-md uppercase tracking-[0.04em]!">Our products</h1>
          <p className="type-body mt-2 max-w-xl text-gray">
            High-quality stainless steel furniture and equipment, made to measure for environments
            where hygiene is paramount.
          </p>
        </Reveal>
      </Section>

      {/* Ranges */}
      <Section className="pb-16 md:pb-20">
        <div className="border-t border-line pt-12 lg:pt-16">
          <Reveal className="flex flex-col gap-4" childrenMode stagger={0.08}>
            <Eyebrow>Product ranges</Eyebrow>
            <h2 className="type-display-sm uppercase tracking-[0.04em]!">Browse our ranges</h2>
          </Reveal>
          <div className="mt-10 lg:mt-12">
            <ProductGrid products={products} categories={categories} />
          </div>
        </div>
      </Section>
    </>
  );
}
