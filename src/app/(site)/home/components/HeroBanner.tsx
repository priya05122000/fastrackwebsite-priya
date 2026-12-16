"use client";

import { useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { useIsomorphicLayoutEffect } from "@/src/hooks/useIsomorphicLayoutEffect";
import { applyLinesSlideUp } from "@/src/lib/gsap/useSplitSlideUp";
import { prefersReducedMotion } from "@/src/lib/gsap/config";
import { GUTTER_X } from "@/src/lib/layout";
import RollingNumber from "@/src/components/common/RollingNumber";
import { STATS } from "@/src/data/company";

const LINES = [
  "Precision Sheet Metal",
  "Fabrication & Stainless",
  "Steel Solutions in Mumbai",
];

// Figures supplied by the client.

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
      className="relative isolate flex min-h-svh flex-col justify-end overflow-hidden bg-primary text-white"
    >
      <div data-hero-img className="absolute inset-0 -z-20 scale-110">
        {/* Poster shows until the video loads, and stays for reduced-motion / no-video cases. */}
        <Image
          src="/home/hero-kitchen.webp"
          alt=""
          aria-hidden
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />
        <video
          aria-hidden
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          className="absolute inset-0 h-full w-full object-cover object-center motion-reduce:hidden"
        >
          <source src="/home/hero-video.mp4" type="video/mp4" />
        </video>
      </div>
      {/* Light blue wash (#dfe8fb) so the navy text stays readable over the video. */}

      <div
        aria-hidden
        className="absolute inset-0 -z-10 bg-[linear-gradient(to_top,rgb(4_2_134/0.5)_0%,rgb(4_2_134/0.46)_25%,rgb(4_2_134/0.4)_40%,rgb(4_2_134/0.3)_52%,rgb(4_2_134/0.18)_63%,rgb(4_2_134/0.08)_74%,rgb(4_2_134/0.03)_85%,rgb(4_2_134/0)_95%)]"
      />

      <div className={`w-full pt-28 pb-8 lg:pb-10 ${GUTTER_X}`}>
        <div
          ref={(el) => {
            fadeRefs.current[0] = el;
          }}
        >
          <p className="type-overline text-white/70">Fast Track Metallic</p>
        </div>

        <h1 className="type-display-md capitalize tracking-[0.07em]! mt-4 lg:mt-5">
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
          className="mt-8 border-t border-white/20 pt-5 lg:mt-10"
        >
          <dl className="grid grid-cols-2 gap-x-8 gap-y-5 sm:flex sm:flex-wrap sm:gap-x-12">
            {STATS.map((stat) => (
              <div key={stat.label} className="flex flex-col gap-1.5">
                <dt className="type-overline order-2 text-white/70">
                  {stat.label}
                </dt>
                <dd className="type-display-sm order-1"><RollingNumber value={stat.value} /></dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
