"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useIsomorphicLayoutEffect } from "@/src/hooks/useIsomorphicLayoutEffect";
import { prefersReducedMotion } from "@/src/lib/gsap/config";

gsap.registerPlugin(ScrollTrigger);

/**
 * Counts from 0 up to a value such as "1,015+" every time it scrolls into view.
 * The final text is rendered on the server, so it is correct without JavaScript.
 */
export default function CountUp({ value, duration = 1.8 }: { value: string; duration?: number }) {
  const ref = useRef<HTMLSpanElement>(null);

  useIsomorphicLayoutEffect(() => {
    const el = ref.current;
    const match = value.match(/^([^\d]*)([\d,]+)(.*)$/);
    if (!el || !match || prefersReducedMotion()) return;
    const [, prefix, digits, suffix] = match;
    const end = parseInt(digits.replace(/,/g, ""), 10);
    const grouped = digits.includes(",");
    const fmt = (n: number) => {
      const r = Math.round(n);
      return `${prefix}${grouped ? r.toLocaleString("en-US") : r}${suffix}`;
    };

    const counter = { n: 0 };
    el.textContent = fmt(0);
    let tween: gsap.core.Tween | null = null;
    const play = () => {
      tween?.kill();
      counter.n = 0;
      tween = gsap.to(counter, {
        n: end,
        duration,
        ease: "power2.out",
        onUpdate: () => { el.textContent = fmt(counter.n); },
      });
    };
    const reset = () => {
      tween?.kill();
      counter.n = 0;
      el.textContent = fmt(0);
    };

    const st = ScrollTrigger.create({
      trigger: el,
      start: "top 92%",
      onEnter: play,
      onEnterBack: play,
      onLeave: reset,
      onLeaveBack: reset,
    });
    return () => {
      st.kill();
      tween?.kill();
      el.textContent = value;
    };
  }, [value, duration]);

  return <span ref={ref}>{value}</span>;
}
