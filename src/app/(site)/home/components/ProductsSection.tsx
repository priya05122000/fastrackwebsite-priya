"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import MediaImage from "@/src/components/common/MediaImage";
import Link from "next/link";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import Section from "@/src/components/common/Section";
import Reveal from "@/src/components/common/Reveal";
import TextLink from "@/src/components/common/TextLink";
import type { Product } from "@/src/types";

const AUTOPLAY_MS = 4000;

/** The list is rendered three times; the middle copy is the "real" one. */
const COPIES = 3;

export default function ProductsSection({ products }: { products: Product[] }) {
  return products.length > 0 ? <ProductsCarousel products={products} /> : null;
}

function ProductsCarousel({ products }: { products: Product[] }) {
  const trackRef = useRef<HTMLUListElement>(null);
  // Autoplay pauses while the pointer, a finger or keyboard focus is on the carousel.
  const pausedRef = useRef(false);
  const settleRef = useRef<number | undefined>(undefined);
  // First visible product (0-based) and how many fit on screen, for the progress bar under the strip.
  const [view, setView] = useState({ start: 0, count: 1 });

  /** Width of one card plus the gap, and of one full copy of the list. */
  const measure = useCallback(() => {
    const el = trackRef.current;
    const card = el?.querySelector("li");
    if (!el || !card) return null;
    const step = card.getBoundingClientRect().width + (parseFloat(getComputedStyle(el).columnGap) || 0);
    return { el, step, set: step * products.length };
  }, [products.length]);

  const updateView = useCallback(() => {
    const m = measure();
    if (!m) return;
    const n = products.length;
    const start = Math.round(m.el.scrollLeft / m.step) % n;
    const count = Math.min(n, Math.max(1, Math.round(m.el.clientWidth / m.step)));
    setView((v) => (v.start === start && v.count === count ? v : { start, count }));
  }, [measure, products.length]);

  // Keep the scroll position inside the middle copy, so the strip never runs out either way.
  const recenter = useCallback(() => {
    const m = measure();
    if (!m) return;
    const { el, set } = m;
    if (el.scrollLeft < set * 0.5) el.scrollLeft += set;
    else if (el.scrollLeft >= set * 1.5) el.scrollLeft -= set;
  }, [measure]);

  useEffect(() => {
    const m = measure();
    if (m) m.el.scrollLeft = m.set;
    const onResize = () => {
      const r = measure();
      if (r) r.el.scrollLeft = r.set + (r.el.scrollLeft % r.set);
    };
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, [measure]);

  useEffect(() => {
    const raf = window.requestAnimationFrame(updateView);
    window.addEventListener("resize", updateView);
    return () => {
      window.cancelAnimationFrame(raf);
      window.removeEventListener("resize", updateView);
    };
  }, [updateView]);

  const onScroll = () => {
    updateView();
    window.clearTimeout(settleRef.current);
    settleRef.current = window.setTimeout(recenter, 150);
  };

  const scrollByCard = useCallback(
    (dir: 1 | -1) => {
      const m = measure();
      if (m) m.el.scrollBy({ left: dir * m.step, behavior: "smooth" });
    },
    [measure],
  );

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setInterval(() => {
      if (!pausedRef.current && !document.hidden) scrollByCard(1);
    }, AUTOPLAY_MS);
    return () => window.clearInterval(id);
  }, [scrollByCard]);

  const pause = () => { pausedRef.current = true; };
  const resume = () => { pausedRef.current = false; };

  const arrowClass =
    "grid size-10 place-items-center rounded-full border border-primary/20 text-primary transition-colors hover:border-primary hover:bg-primary hover:text-white";

  const items = Array.from({ length: COPIES }, (_, copy) => products.map((p, i) => ({ p, i, copy }))).flat();

  return (
    <Section spacing="default">
      <div onMouseEnter={pause} onMouseLeave={resume} onFocus={pause} onBlur={resume} onTouchStart={pause} onTouchEnd={resume}>
        <Reveal
          className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between md:gap-10"
          childrenMode
          stagger={0.08}
        >
          <div>
            <p className="type-overline text-gray">Our products</p>
            <h2 className="type-display-sm capitalize tracking-[0.07em]! mt-4 max-w-2xl">
              Stainless steel products for commercial &amp; industrial applications
            </h2>
          </div>
          <div className="flex shrink-0 gap-2">
            <button type="button" aria-label="Previous products" onClick={() => scrollByCard(-1)} className={arrowClass}>
              <ArrowLeft size={16} />
            </button>
            <button type="button" aria-label="Next products" onClick={() => scrollByCard(1)} className={arrowClass}>
              <ArrowRight size={16} />
            </button>
          </div>
        </Reveal>

        {/* Each card is outlined; the wrapper closes the right edge of the last visible card. */}
        <div className="mt-10 border-r border-primary/60 lg:mt-12">
        <ul
          ref={trackRef}
          onScroll={onScroll}
          className="scrollbar-hide flex snap-x snap-mandatory overflow-x-auto"
        >
          {items.map(({ p, i, copy }) => {
            const clone = copy !== 1;
            return (
              <li
                key={`${copy}-${p.slug}`}
                aria-hidden={clone || undefined}
                className="w-[75%] shrink-0 snap-start border-y border-l border-primary/60 sm:w-1/2 lg:w-1/3"
              >
                <Link
                  href={`/products/${p.slug}`}
                  tabIndex={clone ? -1 : undefined}
                  className="group relative isolate flex aspect-4/5 flex-col justify-between overflow-hidden bg-catalogue p-5"
                >
                  {/* Brushed stainless-steel texture (as in the testimonials) behind each product. */}
                  <div
                    aria-hidden
                    className="absolute inset-0 -z-20 bg-[url('/home/testimonial-steel.webp')] bg-cover bg-center opacity-25"
                  />
                  {p.image && (
                    // Picture sits between the number row and the title, whole and never cropped.
                    <div className="absolute inset-x-6 top-14 bottom-32 -z-10">
                      <MediaImage
                        src={p.image.src}
                        alt={clone ? "" : p.image.alt}
                        fill
                        sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 75vw"
                        className="object-contain transition-transform duration-700 group-hover:scale-105"
                      />
                    </div>
                  )}
                  <div className="flex items-start justify-between text-primary">
                    <span className="type-h3 font-bold leading-none tabular-nums">{String(i + 1).padStart(2, "0")}</span>
                  </div>
                  <div className="flex items-end justify-between gap-4">
                    <h3 className="type-h5 capitalize tracking-[0.07em]!">{p.title}</h3>
                    <span
                      aria-hidden
                      className="grid size-10 shrink-0 place-items-center rounded-full border border-primary/20 text-primary transition-colors group-hover:border-primary group-hover:bg-primary group-hover:text-white"
                    >
                      <ArrowUpRight size={16} />
                    </span>
                  </div>
                </Link>
              </li>
            );
          })}
        </ul>
        </div>

        {/* Progress: the blue bar shows which part of the range is on screen; the label gives its product numbers. */}
        <div className="mt-6 flex items-center gap-6" aria-hidden>
          <div className="relative h-px flex-1 bg-line">
            <div
              className="absolute -top-px h-0.5 bg-primary transition-[left,width] duration-500 ease-out"
              style={{
                left: `${(Math.min(view.start, products.length - view.count) / products.length) * 100}%`,
                width: `${(view.count / products.length) * 100}%`,
              }}
            />
          </div>
          <span className="type-label tabular-nums text-primary">
            {String(view.start + 1).padStart(2, "0")} — {String(((view.start + view.count - 1) % products.length) + 1).padStart(2, "0")}
          </span>
        </div>

        <div className="mt-8 flex justify-end">
          <TextLink href="/products">All products</TextLink>
        </div>
      </div>
    </Section>
  );
}
