"use client";

import { useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { useIsomorphicLayoutEffect } from "@/src/hooks/useIsomorphicLayoutEffect";
import { applyLinesSlideUp } from "@/src/lib/gsap/useSplitSlideUp";
import { prefersReducedMotion } from "@/src/lib/gsap/config";
import { GUTTER_X } from "@/src/lib/layout";

const LINES = [
  "Precision Sheet Metal",
  "Fabrication & Stainless",
  "Steel Solutions in Mumbai",
];

// Figures supplied by the client.
const STATS = [
  { label: "Team members", value: "30+" },
  { label: "Projects completed", value: "1,015+" },
  { label: "Years of experience", value: "13+" },
  { label: "Clients", value: "170+" },
];

export default function HeroBanner() {
  const rootRef = useRef<HTMLElement>(null);
  const lineRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const fadeRefs = useRef<(HTMLDivElement | null)[]>([]);

  useIsomorphicLayoutEffect(() => {
    if (prefersReducedMotion()) return;
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ delay: 0.15 });
      tl.from(
        fadeRefs.current[0],
        { opacity: 0, y: 16, duration: 0.7, ease: "power3.out" },
        0
      );
      applyLinesSlideUp({
        lines: lineRefs.current,
        timeline: tl,
        position: 0.1,
        stagger: 0.12,
        duration: 1,
      });
      tl.from(
        fadeRefs.current[1],
        { opacity: 0, y: 24, duration: 0.8, ease: "power3.out" },
        0.55
      );
      gsap.to("[data-hero-img]", {
        yPercent: 10,
        ease: "none",
        scrollTrigger: {
          trigger: rootRef.current,
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });
    }, rootRef);
    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={rootRef}
      className="relative isolate flex min-h-svh flex-col justify-end overflow-hidden bg-white text-primary"
    >
      <div data-hero-img className="absolute inset-0 -z-20 scale-110">
        <Image
          src="/projects/stair.webp"
          alt="Stainless steel staircase with cable balustrade in a bright white stairwell"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />
      </div>
      {/* White wash: linear-gradient(0deg, #fff 0%, rgb(255 255 255 / 0.9) 50%, rgb(255 255 255 / 0.6) 100%). */}
      <div
        aria-hidden
        className="absolute inset-0 -z-10 bg-linear-to-t from-white from-0% via-white/90 via-50% to-white/60 to-100%"
      />

      <div className={`w-full pt-28 pb-8 lg:pb-10 ${GUTTER_X}`}>
        <div
          ref={(el) => {
            fadeRefs.current[0] = el;
          }}
        >
          <p className="type-overline text-gray">Fast Track Metallic</p>
        </div>

        <h1 className="type-display-lg uppercase tracking-[0.04em]! mt-4 lg:mt-5">
          {LINES.map((line, i) => (
            <span key={line} className="block overflow-hidden pb-[0.06em]">
              <span
                ref={(el) => {
                  lineRefs.current[i] = el;
                }}
                className="block"
              >
                {line}
              </span>
            </span>
          ))}
        </h1>

        <div
          ref={(el) => {
            fadeRefs.current[1] = el;
          }}
          className="mt-8 border-t border-primary/15 pt-5 lg:mt-10"
        >
          <dl className="grid grid-cols-2 gap-x-8 gap-y-5 sm:flex sm:flex-wrap sm:gap-x-12">
            {STATS.map((stat) => (
              <div key={stat.label} className="flex flex-col gap-1.5">
                <dt className="type-overline order-2 text-gray">
                  {stat.label}
                </dt>
                <dd className="type-display-sm order-1">{stat.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
