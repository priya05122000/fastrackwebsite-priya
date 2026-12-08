"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import Section from "@/src/components/common/Section";
import Reveal from "@/src/components/common/Reveal";
import type { Testimonial as TestimonialItem } from "@/src/types";

const AUTOPLAY_MS = 6000;

/** Client reviews: centred quote; with more than one review it fades between them. */
export default function Testimonial({ items }: { items: TestimonialItem[] }) {
  const multiple = items.length > 1;
  const [active, setActive] = useState(0);
  const pausedRef = useRef(false);

  const go = (dir: 1 | -1) => setActive((a) => (a + dir + items.length) % items.length);

  useEffect(() => {
    if (!multiple || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setInterval(() => {
      if (!pausedRef.current && !document.hidden) setActive((a) => (a + 1) % items.length);
    }, AUTOPLAY_MS);
    return () => window.clearInterval(id);
  }, [multiple, items.length]);

  const arrowClass =
    "grid size-10 place-items-center rounded-full border border-primary/20 text-primary transition-colors hover:border-primary hover:bg-primary hover:text-white";

  if (items.length === 0) return null;

  return (
    <Section spacing="default" width="narrow">
      <Reveal className="flex flex-col items-center text-center">
        <p className="type-overline text-gray">Client testimonials</p>
        <h2 className="type-display-sm uppercase tracking-[0.04em]! mt-4">Trust built through every project</h2>

        <div
          className="mt-10 grid w-full"
          aria-roledescription={multiple ? "carousel" : undefined}
          onMouseEnter={() => { pausedRef.current = true; }}
          onMouseLeave={() => { pausedRef.current = false; }}
          onFocus={() => { pausedRef.current = true; }}
          onBlur={() => { pausedRef.current = false; }}
        >
          {/* All slides share one grid cell, so the height fits the longest quote and nothing jumps. */}
          {items.map((t, i) => (
            <figure
              key={i}
              aria-hidden={i !== active}
              aria-roledescription={multiple ? "slide" : undefined}
              aria-label={multiple ? `${i + 1} of ${items.length}` : undefined}
              className={`col-start-1 row-start-1 flex flex-col items-center transition-opacity duration-700 ${
                i === active ? "opacity-100" : "pointer-events-none opacity-0"
              }`}
            >
              <blockquote>
                <p className="type-h3 leading-[1.5]!">&ldquo;{t.quote}&rdquo;</p>
              </blockquote>
              <figcaption className="type-overline mt-6 text-gray">
                {[t.author, t.meta].filter(Boolean).join(" · ")}
              </figcaption>
            </figure>
          ))}
        </div>

        {multiple && (
          <div className="mt-10 flex items-center gap-6">
            <button type="button" aria-label="Previous review" onClick={() => go(-1)} className={arrowClass}>
              <ArrowLeft size={16} />
            </button>
            <div className="flex gap-2">
              {items.map((_, i) => (
                <button
                  key={i}
                  type="button"
                  aria-label={`Show review ${i + 1}`}
                  aria-current={i === active || undefined}
                  onClick={() => setActive(i)}
                  className={`h-0.5 transition-all duration-300 ${i === active ? "w-8 bg-primary" : "w-4 bg-primary/25 hover:bg-primary/50"}`}
                />
              ))}
            </div>
            <button type="button" aria-label="Next review" onClick={() => go(1)} className={arrowClass}>
              <ArrowRight size={16} />
            </button>
          </div>
        )}
      </Reveal>
    </Section>
  );
}
