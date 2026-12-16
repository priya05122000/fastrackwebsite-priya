import Section from "@/src/components/common/Section";
import Eyebrow from "@/src/components/common/Eyebrow";
import Reveal from "@/src/components/common/Reveal";
import ProductGrid from "./components/ProductGrid";
import { getProductCategories, getProducts } from "@/src/service/products";
import { pageMetadata } from "@/src/lib/seo";

export const metadata = pageMetadata({
  title: "Stainless Steel Products Mumbai | Fast Track Metallic",
  description:
    "Browse stainless steel products for commercial and industrial use, including display racks, cabinets, sinks, trolleys, drainage channels and kitchen equipment.",
  path: "/products",
  exact: true,
});

export default async function ProductsPage() {
  const [{ data: products }, { data: categories }] = await Promise.all([getProducts(), getProductCategories()]);

  return (
    <>
      <Section className="page-top pb-16 md:pb-20">
        <Reveal className="flex flex-col gap-4" childrenMode stagger={0.08}>
          <Eyebrow>What we offer</Eyebrow>
          <h1 className="type-display-md capitalize tracking-[0.07em]!">Our products</h1>
          <p className="type-body mt-2 max-w-xl text-gray">
            High-quality stainless steel furniture and equipment, made to measure for environments
            where hygiene is paramount.
          </p>
        </Reveal>
        <div className="mt-10 lg:mt-12">
          <ProductGrid products={products} categories={categories} />
        </div>
      </Section>
    </>
  );
}
