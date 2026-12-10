"use client";

import type { ReactNode } from "react";
import { useFadeIn, type FadeVariant } from "@/src/lib/gsap/useFadeIn";

interface RevealProps {
  children: ReactNode;
  className?: string;
  /** Animate each direct child in turn instead of the wrapper as a whole. */
  childrenMode?: boolean;
  stagger?: number;
  y?: number;
  /** Entrance style: rise (default), slide from the left/right, or zoom in. */
  variant?: FadeVariant;
  as?: "div" | "ul" | "ol";
}

/**
 * Lets server components opt into the GSAP scroll fade-in (useFadeIn) without
 * becoming client components themselves. Honours prefers-reduced-motion.
 */
export default function Reveal({
  children,
  className,
  childrenMode = false,
  stagger = 0.1,
  y = 28,
  variant = "up",
  as = "div",
}: RevealProps) {
  const ref = useFadeIn<HTMLDivElement>({ children: childrenMode, stagger, y, variant });
  const Tag = as;
  return (
    <Tag ref={ref as React.Ref<never>} className={className}>
      {children}
    </Tag>
  );
}
