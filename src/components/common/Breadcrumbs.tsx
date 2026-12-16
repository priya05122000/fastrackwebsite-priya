import Link from "next/link";
import { ChevronRight } from "lucide-react";

export interface Crumb {
  label: string;
  href?: string;
}

interface BreadcrumbsProps {
  /** Trail after "Home". The last item is the current page. */
  crumbs: Crumb[];
  /** "dark" for use over photos and dark backgrounds. */
  tone?: "light" | "dark";
  className?: string;
}

/** Breadcrumb trail for detail pages that do not use the dark CommonBanner. */
export default function Breadcrumbs({ crumbs, tone = "light", className = "" }: BreadcrumbsProps) {
  const dark = tone === "dark";
  const muted = dark ? "text-white/60" : "text-gray";
  const hover = dark ? "hover:text-white" : "hover:text-primary";
  return (
    <nav aria-label="Breadcrumb" className={className}>
      <ol className={`type-overline flex flex-wrap items-center gap-2 ${muted}`}>
        <li>
          <Link href="/" className={`${hover} transition-colors`}>
            Home
          </Link>
        </li>
        {crumbs.map((crumb, i) => (
          <li key={crumb.label} className="flex items-center gap-2">
            <ChevronRight aria-hidden size={14} />
            {crumb.href && i < crumbs.length - 1 ? (
              <Link href={crumb.href} className={`${hover} transition-colors`}>
                {crumb.label}
              </Link>
            ) : (
              <span aria-current="page" className={dark ? "text-white" : "text-primary"}>
                {crumb.label}
              </span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}
