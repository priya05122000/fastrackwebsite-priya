"use client";

import { useEffect, useLayoutEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import type Lenis from "lenis";
import gsap from "gsap";


let ScrollTriggerRef: typeof import("gsap/ScrollTrigger").ScrollTrigger | null = null;

/**
 * Smooth-scroll to a hash target. Lenis already honours the target's CSS
 * scroll-margin-top (room for the fixed navbar). Content above the target can
 * still grow while the scroll runs (fonts, images, client-only sections),
 * which leaves the scroll short, so once it settles we check that the target
 * really sits at its scroll margin and correct it, a few times at most.
 */
function scrollToTarget(lenis: Lenis, el: HTMLElement, tries = 3) {
  lenis.scrollTo(el, {
    duration: tries === 3 ? 1.2 : 0.4,
    onComplete: () => {
      const margin = parseFloat(getComputedStyle(el).scrollMarginTop) || 0;
      const drift = el.getBoundingClientRect().top - margin;
      const atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2;
      if (Math.abs(drift) > 2 && !atBottom && tries > 1) scrollToTarget(lenis, el, tries - 1);
    },
  });
}

/** Is the target sitting at its scroll margin (or as close as the page allows)? */
function isAtTarget(el: HTMLElement) {
  const margin = parseFloat(getComputedStyle(el).scrollMarginTop) || 0;
  const drift = el.getBoundingClientRect().top - margin;
  const atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2;
  return Math.abs(drift) <= 2 || (drift > 0 && atBottom);
}

/**
 * Jump (no animation) so the target sits at its scroll margin. The position is
 * worked out from the browser's real scroll offset: right after a page change
 * Lenis's own stored offset can be stale, and passing it the element directly
 * would land short.
 */
function jumpToTarget(lenis: Lenis | null, el: HTMLElement) {
  const margin = parseFloat(getComputedStyle(el).scrollMarginTop) || 0;
  const max = document.documentElement.scrollHeight - window.innerHeight;
  const y = Math.max(0, Math.min(max, window.scrollY + el.getBoundingClientRect().top - margin));
  window.scrollTo(0, y);
  lenis?.scrollTo(y, { immediate: true, force: true });
}

export default function LenisProvider({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const lenisRef = useRef<Lenis | null>(null);
  // Hash target still owed a scroll — set by the hash effect, consumed
  // (and cleared) by whichever of {Lenis-ready, retry loop} gets there first.
  const pendingHashRef = useRef<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    let rafCallback: ((time: number) => void) | null = null;


    import("lenis").then(({ default: LenisCtor }) => {
      if (cancelled) return;

      const lenis = new LenisCtor({
        duration: 1.2,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        smoothWheel: true,

        syncTouch: false,
      });

      lenisRef.current = lenis;
      window.__lenis = lenis;

      // Lenis just took over scroll control — if a hash-scroll is still
      // pending (e.g. the native fallback was mid-animation when Lenis
      // initialized and got frozen), hand Lenis the real target now.
      if (pendingHashRef.current) {
        const el = document.querySelector(pendingHashRef.current);
        if (el && !isAtTarget(el as HTMLElement)) jumpToTarget(lenis, el as HTMLElement);
        pendingHashRef.current = null;
      }

      import("gsap/ScrollTrigger").then(({ ScrollTrigger }) => {
        if (cancelled) return;
        ScrollTriggerRef = ScrollTrigger;
        lenis.on("scroll", ScrollTrigger.update);
      });

      rafCallback = (time: number) => lenis.raf(time * 1000);
      gsap.ticker.add(rafCallback);
      gsap.ticker.lagSmoothing(0);
    });

    return () => {
      cancelled = true;
      if (rafCallback) gsap.ticker.remove(rafCallback);
      lenisRef.current?.destroy();
      lenisRef.current = null;
      delete window.__lenis;
    };
  }, []);

  useLayoutEffect(() => {
    let hash = window.location.hash;

    // Defensively collapse a malformed/duplicated fragment (e.g. from a
    // stale history entry like "#contact-form#contact-form") down to the
    // first valid segment.
    if (hash.indexOf("#", 1) !== -1) {
      hash = hash.slice(0, hash.indexOf("#", 1));
      history.replaceState(null, "", window.location.pathname + window.location.search + hash);
    }

    if (!hash) {
      pendingHashRef.current = null;
      window.scrollTo(0, 0);
      lenisRef.current?.scrollTo(0, { immediate: true });
      return () => {
        ScrollTriggerRef?.getAll().forEach((t) => t.kill());
      };
    }

    // Arriving from another page: jump straight to the section instead of
    // animating down from the top through every section above it. Do it here,
    // before the first paint, when the target is already rendered.
    pendingHashRef.current = hash;
    let cancelled = false;
    const find = () => document.querySelector<HTMLElement>(hash);

    const first = find();
    if (first) jumpToTarget(lenisRef.current, first);

    // Content above the target (fonts, images, client-only sections) can still
    // change height after this, and Lenis may briefly reapply an old offset,
    // so keep the target in place and correct any drift.
    // Stop as soon as the visitor scrolls themselves.
    const stop = () => {
      cancelled = true;
      pendingHashRef.current = null;
    };
    const userEvents = ["wheel", "touchstart", "keydown", "mousedown"] as const;
    userEvents.forEach((ev) => window.addEventListener(ev, stop, { once: true, passive: true }));

    // Check every frame (before it is painted) for a short while.
    const startedAt = performance.now();
    let frame = 0;
    const check = () => {
      if (cancelled) return;
      const el = find();
      if (el && !isAtTarget(el)) jumpToTarget(lenisRef.current, el);
      if (performance.now() - startedAt < 1500) frame = requestAnimationFrame(check);
      else pendingHashRef.current = null;
    };
    frame = requestAnimationFrame(check);

    return () => {
      cancelled = true;
      cancelAnimationFrame(frame);
      userEvents.forEach((ev) => window.removeEventListener(ev, stop));
      ScrollTriggerRef?.getAll().forEach((t) => t.kill());
    };
  }, [pathname]);

  // Links to a section of the page already open (e.g. the menu's "Projects"
  // while on /about-us) change only the hash, so the pathname effect above
  // never runs. Handle those clicks here.
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const a = (e.target as Element | null)?.closest?.("a[href*='#']") as HTMLAnchorElement | null;
      if (!a || a.target === "_blank") return;
      const url = new URL(a.href, window.location.href);
      if (url.origin !== window.location.origin || url.pathname !== window.location.pathname || !url.hash) return;
      const el = document.querySelector<HTMLElement>(url.hash);
      if (!el) return;
      e.preventDefault();
      if (window.location.hash !== url.hash) history.pushState(null, "", url.hash);
      // Keep keyboard focus with the jump (e.g. the "Skip to content" link).
      if (el.hasAttribute("tabindex")) el.focus({ preventScroll: true });
      // Let an open menu close (which restarts Lenis) before scrolling.
      setTimeout(() => {
        if (lenisRef.current) scrollToTarget(lenisRef.current, el);
        else el.scrollIntoView({ behavior: "smooth", block: "start" });
      }, 50);
    };
    // Capture phase: run before next/link's own handler, which would otherwise
    // claim the click first.
    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, []);

  useEffect(() => {
    let refreshed = false;
    const refreshOnce = () => {
      if (refreshed) return;
      refreshed = true;
      ScrollTriggerRef?.refresh();
    };

    const id = setTimeout(refreshOnce, 300);

    let cancelled = false;
    document.fonts.ready.then(() => {
      if (!cancelled) refreshOnce();
    });

    return () => {
      cancelled = true;
      clearTimeout(id);
    };
  }, [pathname]);

  return <>{children}</>;
}
