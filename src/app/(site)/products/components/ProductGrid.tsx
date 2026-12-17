"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useIsomorphicLayoutEffect } from "@/src/hooks/useIsomorphicLayoutEffect";
import { prefersReducedMotion } from "@/src/lib/gsap/config";
import ProductCard from "@/src/components/cards/ProductCard";
import type { Product, ProductCategory } from "@/src/types";

const ALL = "all";

gsap.registerPlugin(ScrollTrigger);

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

  const rootRef = useRef<HTMLDivElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);
  const firstRender = useRef(true);
  const visible = filter === ALL ? products : products.filter((p) => p.categoryId === filter);

  // After picking any category (including "All"), show the list from its first card: scroll up so the
  // component sits right under the navbar, with the tabs stuck on top of the first row. The component's
  // own top is used (not the sticky tabs or the cards), so the target never depends on animations or on
  // how long the new list is. Repeated for a moment because the scroll position can shift while the new
  // list (a different length) and the card animations settle.
  useIsomorphicLayoutEffect(() => {
    if (firstRender.current) {
      firstRender.current = false;
      return;
    }
    const NAVBAR = 64; // fixed navbar height (h-16)
    const jump = () => {
      const root = rootRef.current;
      if (!root) return;
      const target = root.getBoundingClientRect().top + window.scrollY - NAVBAR;
      if (window.scrollY <= target + 1) return;
      // The site scrolls through Lenis, which keeps its own scroll position: move it as well, or the
      // next wheel scroll starts from its old position and drags the page away from the first card.
      if (window.__lenis) window.__lenis.scrollTo(target, { immediate: true, force: true });
      else window.scrollTo({ top: target, behavior: "instant" });
    };
    jump();
    const raf = window.requestAnimationFrame(jump);
    const t1 = window.setTimeout(jump, 120);
    const t2 = window.setTimeout(jump, 400);
    return () => {
      window.cancelAnimationFrame(raf);
      window.clearTimeout(t1);
      window.clearTimeout(t2);
    };
  }, [filter]);

  // Each row of cards rises and zooms in as it scrolls into view (cards entering together are staggered).
  useIsomorphicLayoutEffect(() => {
    const grid = gridRef.current;
    if (!grid || prefersReducedMotion()) return;
    const ctx = gsap.context(() => {
      const cards = Array.from(grid.children) as HTMLElement[];
      gsap.set(cards, { opacity: 0, y: 48, scale: 0.94 });
      ScrollTrigger.batch(cards, {
        start: "top 92%",
        once: true,
        onEnter: (batch) =>
          gsap.to(batch, { opacity: 1, y: 0, scale: 1, duration: 0.7, ease: "power3.out", stagger: 0.1, overwrite: true }),
      });
    }, grid);
    return () => ctx.revert();
  }, [filter, visible.length]);

  const tabClass = (active: boolean) =>
    `type-label border px-4 py-2 transition-colors ${
      active ? "border-primary bg-primary text-white" : "border-line text-gray hover:border-primary hover:text-primary"
    }`;

  return (
    <div ref={rootRef}>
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
        <div
          ref={gridRef}
          key={filter}
          className="mt-8 grid pt-px pl-px [overflow-anchor:none] sm:grid-cols-2 lg:grid-cols-3 [&>*]:-mt-px [&>*]:-ml-px"
        >
          {visible.map((product, i) => (
            <ProductCard key={product.slug} product={product} index={i} />
          ))}
        </div>
      )}
    </div>
  );
}
