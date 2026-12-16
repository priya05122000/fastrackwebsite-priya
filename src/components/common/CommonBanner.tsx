import Image from "next/image";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import Section from "./Section";
import Eyebrow from "./Eyebrow";

interface Crumb {
  label: string;
  href?: string;
}

interface CommonBannerProps {
  title: string;
  eyebrow?: string;
  intro?: string;
  image?: string;
  imageAlt?: string;
  /** Trail after "Home". The last item is the current page. */
  breadcrumbs: Crumb[];
}

/** Inner-page hero: dark steel band with photo, breadcrumb and page title (the page's h1). */
export default function CommonBanner({
  title,
  eyebrow,
  intro,
  image = "/common/banner.webp",
  imageAlt = "",
  breadcrumbs,
}: CommonBannerProps) {
  return (
    <div className="relative isolate overflow-hidden bg-primary text-white">
      <Image
        src={image}
        alt={imageAlt}
        fill
        priority
        sizes="100vw"
        className="-z-20 object-cover opacity-45"
      />
      <div aria-hidden className="absolute inset-0 -z-10 bg-linear-to-r from-primary via-primary/85 to-primary/30" />

      <Section className="page-top pb-16 lg:pb-24">
        <nav aria-label="Breadcrumb" className="mb-8">
          <ol className="type-overline flex flex-wrap items-center gap-2 text-white/60">
            <li>
              <Link href="/" className="hover:text-white transition-colors">
                Home
              </Link>
            </li>
            {breadcrumbs.map((crumb, i) => (
              <li key={crumb.label} className="flex items-center gap-2">
                <ChevronRight aria-hidden size={14} />
                {crumb.href && i < breadcrumbs.length - 1 ? (
                  <Link href={crumb.href} className="hover:text-white transition-colors">
                    {crumb.label}
                  </Link>
                ) : (
                  <span aria-current="page" className="text-white">
                    {crumb.label}
                  </span>
                )}
              </li>
            ))}
          </ol>
        </nav>

        <div className="max-w-3xl flex flex-col gap-4">
          {eyebrow && <Eyebrow tone="dark">{eyebrow}</Eyebrow>}
          <h1 className="type-display-md capitalize tracking-[0.07em]!">{title}</h1>
          {intro && <p className="type-body-sm mt-2 text-white/70 max-w-xl">{intro}</p>}
        </div>
      </Section>
    </div>
  );
}
