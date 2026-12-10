"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useIsomorphicLayoutEffect } from "@/src/hooks/useIsomorphicLayoutEffect";
import { prefersReducedMotion } from "@/src/lib/gsap/config";

gsap.registerPlugin(ScrollTrigger);

const DIGITS = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9];

/**
 * Odometer-style number: every digit rolls upward from 0 to its value, one after another,
 * each time the number scrolls into view. Rendered at its final value without JavaScript.
 */
export default function RollingNumber({ value, className }: { value: string; className?: string }) {
  const rootRef = useRef<HTMLSpanElement>(null);
  const chars = value.split("");

  useIsomorphicLayoutEffect(() => {
    const root = rootRef.current;
    if (!root || prefersReducedMotion()) return;
    const cols = Array.from(root.querySelectorAll<HTMLElement>("[data-digit]"));
    const target = (el: HTMLElement) => -Number(el.dataset.digit) * 10;
    cols.forEach((el) => { el.style.transform = ""; }); // GSAP takes over the server-rendered offset
    const reset = () => { gsap.killTweensOf(cols); gsap.set(cols, { yPercent: 0 }); };
    const roll = () => {
      reset();
      cols.forEach((el, i) =>
        gsap.to(el, { yPercent: target(el), duration: 1.4 + i * 0.25, ease: "power3.out", delay: i * 0.08 }),
      );
    };
    reset();
    const st = ScrollTrigger.create({
      trigger: root,
      start: "top 92%",
      onEnter: roll,
      onEnterBack: roll,
      onLeave: reset,
      onLeaveBack: reset,
    });
    return () => {
      st.kill();
      gsap.killTweensOf(cols);
      cols.forEach((el) => gsap.set(el, { yPercent: target(el) }));
    };
  }, [value]);

  return (
    <span ref={rootRef} role="text" aria-label={value} className={`inline-flex ${className ?? ""}`}>
      {chars.map((ch, i) =>
        /\d/.test(ch) ? (
          <span key={i} aria-hidden className="inline-block h-[1em] overflow-hidden leading-none">
            <span
              data-digit={ch}
              className="flex flex-col items-center"
              style={{ transform: `translateY(${-Number(ch) * 10}%)` }}
            >
              {DIGITS.map((d) => (
                <span key={d} className="block h-[1em] leading-none">{d}</span>
              ))}
            </span>
          </span>
        ) : (
          <span key={i} aria-hidden>{ch}</span>
        ),
      )}
    </span>
  );
}
