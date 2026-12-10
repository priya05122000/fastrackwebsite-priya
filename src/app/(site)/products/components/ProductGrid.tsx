"use client";

import { useEffect, useMemo, useState } from "react";
import ProductCard from "@/src/components/cards/ProductCard";
import Reveal from "@/src/components/common/Reveal";
import type { Product, ProductCategory } from "@/src/types";

const ALL = "all";

/** All products with product-category tabs (only categories that have a product are offered). */
export default function ProductGrid({ products, categories }: { products: Product[]; categories: ProductCategory[] }) {
  const [filter, setFilter] = useState(ALL);

  const tabs = useMemo(
    () => categories.filter((c) => products.some((p) => p.categoryId === c.id)),
    [categories, products],
  );
  // Open on a category tab when linked as /products?category=<slug> (e.g. from the About us page).
  useEffect(() => {
    const slug = new URLSearchParams(window.location.search).get("category");
    const match = slug && categories.find((c) => c.slug === slug);
    // eslint-disable-next-line react-hooks/set-state-in-effect -- one-off read of the URL after mount
    if (match) setFilter(match.id);
  }, [categories]);

  const visible = filter === ALL ? products : products.filter((p) => p.categoryId === filter);
  const tabClass = (active: boolean) =>
    `type-label border px-4 py-2 transition-colors ${
      active ? "border-primary bg-primary text-white" : "border-line text-gray hover:border-primary hover:text-primary"
    }`;

  return (
    <div>
      {tabs.length > 0 && (
        <div
          role="tablist" aria-label="Filter products by category"
          // Sticks under the fixed navbar (h-16) while the grid scrolls; one scrollable row on phones.
          className="scrollbar-hide sticky top-16 z-20 -mx-6 flex gap-2 overflow-x-auto border-b border-line bg-white px-6 pt-3 pb-5 sm:mx-0 sm:flex-wrap sm:px-0 [&>button]:shrink-0"
        >
          {[{ id: ALL, name: "All" }, ...tabs].map((tab) => (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={tab.id === filter}
              onClick={() => setFilter(tab.id)}
              className={tabClass(tab.id === filter)}
            >
              {tab.name}
            </button>
          ))}
        </div>
      )}

      <p className="sr-only" aria-live="polite">
        Showing {visible.length} {visible.length === 1 ? "product" : "products"}
      </p>

      {visible.length === 0 ? (
        <p className="type-body mt-10 text-gray">Our product range is being updated. Please check back soon.</p>
      ) : (
        <Reveal
          key={filter}
          className="mt-8 grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3"
          childrenMode
          stagger={0.08}
        >
          {visible.map((product, i) => (
            <ProductCard key={product.slug} product={product} index={i} />
          ))}
        </Reveal>
      )}
    </div>
  );
}
