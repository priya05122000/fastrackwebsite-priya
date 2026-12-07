import Link from "next/link";
import type { ReactNode } from "react";
import { ArrowUpRight } from "lucide-react";

/**
 * Colour follows the background it sits on:
 * - "primary": navy button, for white / light sections.
 * - "light":   white button, for navy sections.
 * - "ghost-light": text-only link on navy sections.
 */
type Variant = "primary" | "light" | "ghost-light";

interface ButtonProps {
  href: string;
  children: ReactNode;
  variant?: Variant;
  className?: string;
  /** Show the trailing arrow (default true). */
  arrow?: boolean;
  external?: boolean;
}

const variantClasses: Record<Variant, string> = {
  primary: "bg-primary text-white hover:bg-charcoal",
  light: "bg-white text-primary hover:bg-surface",
  "ghost-light": "text-white hover:text-accent-bright px-0!",
};

/** Link styled as a button. Internal hrefs use next/link. */
export default function Button({
  href,
  children,
  variant = "primary",
  className = "",
  arrow = true,
  external = false,
}: ButtonProps) {
  const classes = `group type-button inline-flex items-center gap-3 px-4 py-2 transition-colors duration-300 ${variantClasses[variant]} ${className}`;
  const content = (
    <>
      <span>{children}</span>
      {arrow && (
        <ArrowUpRight
          aria-hidden
          size={18}
          className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
        />
      )}
    </>
  );

  if (external || /^(https?:|mailto:|tel:)/.test(href)) {
    return (
      <a
        href={href}
        className={classes}
        {...(href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      >
        {content}
      </a>
    );
  }

  return (
    <Link href={href} className={classes}>
      {content}
    </Link>
  );
}
