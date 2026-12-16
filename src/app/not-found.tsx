import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { NAV_LINKS } from "@/src/lib/site-links";
import { SITE_NAME } from "@/src/data/site";

export const metadata: Metadata = {
  title: "Page not found",
  robots: { index: false },
};

// Rendered outside the (site) layout, so it carries its own minimal chrome.
export default function NotFound() {
  return (
    <main className="relative isolate flex min-h-dvh items-center overflow-hidden bg-primary text-white">
      <div className="mx-auto flex w-full max-w-[90%] flex-col gap-8 py-20 sm:max-w-156">
        <Link href="/" aria-label={`${SITE_NAME}, home`}>
          <Image src="/logo/fasttrack-logo-white.png" alt={SITE_NAME} width={998} height={219} className="h-10 w-auto" />
        </Link>
        <p className="type-display-2xl text-accent-bright">404</p>
        <h1 className="type-display-sm capitalize tracking-[0.07em]!">This page has been cut from the sheet.</h1>
        <p className="type-body-lg text-white/70">
          The page you&apos;re looking for doesn&apos;t exist or has moved. Try one of these instead:
        </p>
        <ul className="flex flex-wrap gap-3">
          {NAV_LINKS.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                className="type-label inline-flex items-center bg-white px-4 py-2 text-primary transition-colors hover:bg-surface"
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </main>
  );
}
