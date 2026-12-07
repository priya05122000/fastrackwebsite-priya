import Link from "next/link";
import type { ReactNode } from "react";
import { ArrowRight } from "lucide-react";

interface TextLinkProps {
  href: string;
  children: ReactNode;
  /** "dark" for navy sections. */
  tone?: "light" | "dark";
  className?: string;
}

/** Underlined text link with an arrow, e.g. "All projects", "About us". */
export default function TextLink({ href, children, tone = "light", className = "" }: TextLinkProps) {
  const colors =
    tone === "dark"
      ? "border-white/30 text-white hover:border-white"
      : "border-primary/30 text-primary hover:border-primary";
  return (
    <Link
      href={href}
      className={`group type-label inline-flex items-center gap-2 border-b pb-1 transition-colors ${colors} ${className}`}
    >
      {children}
      <ArrowRight aria-hidden size={14} className="transition-transform group-hover:translate-x-0.5" />
    </Link>
  );
}
