import Link from "next/link";
import Section from "@/src/components/common/Section";
import Eyebrow from "@/src/components/common/Eyebrow";
import Reveal from "@/src/components/common/Reveal";
import type { Product } from "@/src/types";

export default function Offerings({ products }: { products: Product[] }) {
  return (
    <Section spacing="default">
      <Eyebrow>What we offer</Eyebrow>
      <h2 className="type-display-sm uppercase tracking-[0.04em]! mt-4">The art of steel fabrication</h2>
      <Reveal as="ul" className="mt-10 border-t border-line" childrenMode stagger={0.06}>
        {products.map((product, i) => (
          <li key={product.slug} className="border-b border-line">
            <Link
              href={`/products/${product.slug}`}
              className="group grid gap-2 py-6 md:grid-cols-[5rem_1.2fr_1.5fr] md:items-center md:gap-8"
            >
              <span className="type-h5 text-gray">{String(i + 1).padStart(2, "0")}</span>
              <span className="type-h5 uppercase tracking-[0.04em]! transition-opacity group-hover:opacity-70">
                {product.title}
              </span>
              <span className="type-body-sm text-gray">{product.summary}</span>
            </Link>
          </li>
        ))}
      </Reveal>
    </Section>
  );
}
