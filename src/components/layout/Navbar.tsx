"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { prefersReducedMotion } from "@/src/lib/gsap/config";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Mail, MapPin, Menu, Phone, X } from "lucide-react";
import { NAV_LINKS, ENQUIRY_HREF, MAILTO_HREF, TEL_HREF } from "@/src/lib/site-links";
import { CONTACT, SITE_NAME, WORKING_HOURS } from "@/src/data/site";
import SocialIconLinks from "@/src/components/common/SocialIconLinks";
import { GUTTER_X } from "@/src/lib/layout";

function isActive(pathname: string, href: string) {
  return href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`);
}

export default function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  // The panel stays mounted until its closing animation has finished.
  const [shown, setShown] = useState(false);
  const panelRef = useRef<HTMLDivElement>(null);
  if (open && !shown) setShown(true);
  // Close the menu on navigation (render-time reset, no effect needed).
  const [lastPath, setLastPath] = useState(pathname);
  if (pathname !== lastPath) {
    setLastPath(pathname);
    setOpen(false);
  }

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Lock page scroll (native + Lenis) while the menu is open.
  useEffect(() => {
    document.documentElement.style.overflow = open ? "hidden" : "";
    document.documentElement.style.backgroundColor = open ? "var(--color-primary)" : "";
    if (open) window.__lenis?.stop();
    else window.__lenis?.start();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  // Open: the panel wipes down from the top, then its content rises in one by one. Close: wipes back up.
  useEffect(() => {
    const panel = panelRef.current;
    if (!panel || !shown) return;
    if (prefersReducedMotion()) {
      if (!open) gsap.delayedCall(0, () => setShown(false));
      return;
    }
    const items = panel.querySelectorAll("[data-menu-item]");
    gsap.killTweensOf([panel, items]);
    if (open) {
      gsap.fromTo(panel, { clipPath: "inset(0 0 100% 0)" }, { clipPath: "inset(0 0 0% 0)", duration: 0.7, ease: "power3.inOut" });
      gsap.fromTo(
        items,
        { y: 36, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.7, ease: "power3.out", stagger: 0.07, delay: 0.3 },
      );
    } else {
      gsap.to(items, { opacity: 0, duration: 0.2, ease: "power1.in" });
      gsap.to(panel, {
        clipPath: "inset(0 0 100% 0)",
        duration: 0.5,
        ease: "power3.inOut",
        delay: 0.1,
        onComplete: () => setShown(false),
      });
    }
  }, [open, shown]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 bg-white transition-shadow duration-300 ${
        scrolled && !open ? "shadow-[0_6px_24px_-12px_rgb(4_2_134/0.25)]" : ""
      }`}
    >
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:bg-white focus:px-4 focus:py-2 focus:text-primary"
      >
        Skip to content
      </a>

      <div className={`flex h-16 w-full items-center justify-between gap-6 border-b border-line lg:grid lg:grid-cols-[1fr_auto_1fr] ${GUTTER_X}`}>
        {/* Left: Menu (desktop) */}
        <div className="hidden lg:flex">
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            className="type-label flex items-center gap-3 py-2 text-primary transition-opacity hover:opacity-70"
          >
            {open ? <X aria-hidden size={20} /> : <Menu aria-hidden size={20} />}
            {open ? "Close" : "Menu"}
          </button>
        </div>

        {/* Center: logo */}
        <Link href="/" aria-label={`${SITE_NAME}, home`} className="shrink-0">
          <Image
            src="/logo/fasttrack-logo-dark.png"
            alt={SITE_NAME}
            width={998}
            height={219}
            priority
            sizes="(min-width: 640px) 222px, 200px"
            className="h-9 w-auto sm:h-10"
          />
        </Link>

        {/* Right: phone, CTA */}
        <div className="flex items-center justify-end gap-3 lg:gap-8">
          <a
            href={TEL_HREF}
            className="type-label hidden items-center gap-2 text-gray transition-colors hover:text-primary xl:flex"
          >
            <Phone aria-hidden size={15} />
            {CONTACT.phone.display}
          </a>
          <Link
            href={ENQUIRY_HREF}
            className="type-button hidden items-center bg-primary px-4 py-2 text-white transition-colors hover:bg-charcoal sm:inline-flex"
          >
            Send a brief
          </Link>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            className="grid place-items-center border border-primary/20 p-2 text-primary lg:hidden"
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {/* Full menu: pages and contact details. */}
      <div
        id="mobile-menu"
        ref={panelRef}
        hidden={!shown}
        data-lenis-prevent
        className="h-[calc(100dvh-4rem)] scrollbar-hide overflow-y-auto overscroll-contain bg-primary"
      >
        <div className={`grid gap-12 py-10 lg:grid-cols-12 lg:gap-16 lg:py-16 ${GUTTER_X}`}>
          <nav aria-label="Site menu" className="lg:col-span-6">
            <p data-menu-item className="type-overline mb-6 text-white/50">Pages</p>
            <ul className="flex flex-col">
              {NAV_LINKS.map((link) => {
                const active = isActive(pathname, link.href);
                return (
                  <li key={link.href} data-menu-item className="border-b border-white/10 first:border-t">
                    <Link
                      href={link.href}
                      onClick={() => setOpen(false)}
                      aria-current={active ? "page" : undefined}
                      className={`type-display-sm flex py-4 transition-opacity hover:opacity-70 ${active ? "text-accent-bright" : "text-white"}`}
                    >
                      {link.label}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="flex flex-col gap-10 lg:col-span-5 lg:col-start-8">
            <div data-menu-item>
              <p className="type-overline mb-6 text-white/50">Get in touch</p>
              <div className="flex flex-col gap-3 text-white/80">
                <a href={TEL_HREF} className="type-body-lg flex items-center gap-3 hover:text-white">
                  <Phone aria-hidden size={16} className="shrink-0" />
                  {CONTACT.phone.display}
                </a>
                <a href={MAILTO_HREF} className="type-body-lg flex items-center gap-3 hover:text-white">
                  <Mail aria-hidden size={16} className="shrink-0" />
                  {CONTACT.email}
                </a>
                <a
                  href={CONTACT.mapUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="type-body flex gap-3 text-white/60 hover:text-white"
                >
                  <MapPin aria-hidden size={16} className="mt-1 shrink-0" />
                  {CONTACT.address.line}
                </a>
              </div>
            </div>

            <div data-menu-item>
              <p className="type-overline mb-4 text-white/50">Working hours</p>
              <dl className="flex flex-col gap-2">
                {WORKING_HOURS.map((row) => (
                  <div key={row.days} className="type-body-sm flex justify-between gap-6 text-white/70">
                    <dt>{row.days}</dt>
                    <dd className="text-white">{row.hours}</dd>
                  </div>
                ))}
              </dl>
            </div>

            <div data-menu-item className="flex flex-col gap-6">
              <SocialIconLinks variant="dark" />
              <Link
                href={ENQUIRY_HREF}
                className="type-button flex items-center justify-center bg-white px-4 py-2 text-primary transition-colors hover:bg-surface sm:hidden"
              >
                Send a brief
              </Link>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
