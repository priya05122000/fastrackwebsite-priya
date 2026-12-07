import React from "react";
import type { JSX } from "react";

type EyebrowTag = "h1" | "h2" | "h3" | "h4" | "p" | "span";

interface EyebrowProps extends React.HTMLAttributes<HTMLElement> {
  as?: EyebrowTag;
  /** "dark" for use on dark backgrounds. */
  tone?: "light" | "dark";
  align?: "left" | "center";
  children: React.ReactNode;
  className?: string;
}

/**
 * Small "kicker" label above section headings: spaced uppercase text. Defaults to `<p>`; pass `as` only where it really
 * is the heading.
 */
const Eyebrow = React.forwardRef<HTMLElement, EyebrowProps>(
  ({ as = "p", tone = "light", align = "left", children, className = "", ...rest }, ref) => {
    const Tag = as as keyof JSX.IntrinsicElements;
    return React.createElement(
      Tag,
      {
        ref,
        className: `type-overline ${tone === "dark" ? "text-white/60" : "text-gray"} ${
          align === "center" ? "text-center" : ""
        } ${className}`,
        ...rest,
      },
      children
    );
  }
);

Eyebrow.displayName = "Eyebrow";

export default Eyebrow;
