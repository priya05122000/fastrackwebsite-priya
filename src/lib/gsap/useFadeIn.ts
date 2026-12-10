"use client";

import { useRef } from "react";
import { useIsomorphicLayoutEffect } from "@/src/hooks/useIsomorphicLayoutEffect";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { prefersReducedMotion } from "./config";

export type FadeVariant = "up" | "left" | "right" | "zoom";

/** Starting state for each entrance style; everything animates to its natural position. */
export function fadeFrom(variant: FadeVariant, y: number, opacity: number): gsap.TweenVars {
  switch (variant) {
    case "left": return { opacity, x: -48, y: 0 };
    case "right": return { opacity, x: 48, y: 0 };
    case "zoom": return { opacity, scale: 0.92, y: 0 };
    default: return { opacity, y };
  }
}

export interface FadeInOptions {
  /** Entrance style. Default: "up" */
  variant?: FadeVariant;
  /** y offset to animate from (px). Default: 30 */
  y?: number;
  /** opacity start. Default: 0 */
  opacity?: number;
  /** duration in seconds. Default: 0.8 */
  duration?: number;
  /** ease string. Default: "power3.out" */
  ease?: string;
  /** stagger between children (seconds). Default: 0 */
  stagger?: number;
  /** ScrollTrigger start string. Default: "top 85%" */
  start?: string;
  /** animate children instead of the container itself */
  children?: boolean;
  /** true = play once. false (default) = replay each time it scrolls into view. */
  once?: boolean;
}

/**
 * useFadeIn — Fade + slide-up reveal on scroll using GSAP ScrollTrigger.
 * Drop-in replacement for AOS. Apply to a container ref.
 */
export function useFadeIn<T extends HTMLElement>(
  options: FadeInOptions = {}
): React.RefObject<T | null> {
  const ref = useRef<T>(null);
  const {
    variant = "up",
    y = 30,
    opacity = 0,
    duration = 0.8,
    ease = "power3.out",
    stagger = 0,
    start = "top 85%",
    children = false,
    once = false,
  } = options;

  useIsomorphicLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;

    const targets = children ? Array.from(el.children) as HTMLElement[] : [el];
    if (targets.length === 0) return;

    if (prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        targets,
        fadeFrom(variant, y, opacity),
        {
          opacity: 1,
          x: 0,
          y: 0,
          scale: 1,
          duration,
          ease,
          stagger,
          scrollTrigger: {
            trigger: el,
            start,
            toggleActions: once
              ? "play none none none"
              : "play reset play reset",
          },
        }
      );
    });

    return () => ctx.revert();
  }, []);

  return ref;
}

/**
 * applyFadeIn — imperative version for use inside useLayoutEffect / matchMedia callbacks.
 */
export function applyFadeIn(
  targets: HTMLElement | HTMLElement[] | null,
  trigger: HTMLElement | null,
  options: FadeInOptions = {}
) {
  if (!targets || !trigger) return;

  const els = Array.isArray(targets) ? targets : [targets];
  const {
    y = 30,
    opacity = 0,
    duration = 0.8,
    ease = "power3.out",
    stagger = 0,
    start = "top 85%",
    once = false,
  } = options;

  if (prefersReducedMotion()) return;

  gsap.fromTo(
    els,
    { opacity, y },
    {
      opacity: 1,
      y: 0,
      duration,
      ease,
      stagger,
      scrollTrigger: {
        trigger,
        start,
        toggleActions: once ? "play none none none" : "play reset play reset",
      },
    }
  );
}

// Ensure plugin is registered (idempotent)
if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}
