"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { ArrowLeft, ArrowRight, Star, UserRound } from "lucide-react";
import MediaImage from "@/src/components/common/MediaImage";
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
    <Section spacing="default" width="narrow" className="isolate overflow-hidden bg-[#ebeaff]">
      {/* Riveted steel-plate texture, tinted to the brand blue and kept faint, faded into the section colour at the top and bottom. */}
      <Image
        src="/home/testimonial-metal.webp"
        alt=""
        aria-hidden
        fill
        sizes="100vw"
        className="-z-20 object-cover opacity-[0.10]"
      />
      <div aria-hidden className="absolute inset-0 -z-10 bg-linear-to-b from-[#ebeaff] via-[#ebeaff]/30 to-[#ebeaff]" />
      <Reveal variant="zoom" className="flex flex-col items-center text-center">
        <p className="type-overline text-gray">Client testimonials</p>
        <h2 className="type-display-sm capitalize tracking-[0.07em]! mt-4">
          Trust built through
          <br />
          every project
        </h2>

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
              {t.rating && (
                <div className="mb-6 flex gap-1 text-accent" role="img" aria-label={`Rated ${t.rating} out of 5`}>
                  {Array.from({ length: 5 }, (_, n) => (
                    <Star key={n} aria-hidden size={16} className={n < t.rating! ? "fill-current" : "opacity-30"} />
                  ))}
                </div>
              )}
              <blockquote>
                <p className="type-h3 leading-[1.5]! text-gray">&ldquo;{t.quote}&rdquo;</p>
              </blockquote>
              <figcaption className="mt-8 flex items-center gap-4 text-left">
                {/* Empty avatar when there is no photo (or it fails to load); the photo covers it otherwise. */}
                <span className="relative grid size-14 shrink-0 place-items-center overflow-hidden rounded-full border border-line bg-surface text-gray/60">
                  <UserRound aria-hidden size={26} strokeWidth={1.5} />
                  {t.photo && <MediaImage src={t.photo} alt="" fill sizes="56px" className="object-cover" />}
                </span>
                <span className="flex flex-col gap-1">
                  {t.author && <span className="type-overline text-primary">{t.author}</span>}
                  {(t.meta || t.platform) && (
                    <span className="type-body-sm text-gray">
                      {[t.meta, t.platform && `via ${t.platform}`].filter(Boolean).join(" · ")}
                    </span>
                  )}
                </span>
              </figcaption>
            </figure>
          ))}
        </div>

        {multiple && (
          <div className="mt-10 flex items-center gap-6">
            <button type="button" aria-label="Previous review" onClick={() => go(-1)} className={arrowClass}>
              <ArrowLeft size={16} />
            </button>
            <p className="type-overline min-w-16 text-center text-gray" aria-live="polite">
              <span className="text-primary">{String(active + 1).padStart(2, "0")}</span>
              {" / "}
              {String(items.length).padStart(2, "0")}
            </p>
            <button type="button" aria-label="Next review" onClick={() => go(1)} className={arrowClass}>
              <ArrowRight size={16} />
            </button>
          </div>
        )}
      </Reveal>
    </Section>
  );
}
