import { Mail } from "lucide-react";
import { ICON_PATHS } from "@/src/components/common/SocialIconLinks";

// X is not in the shared icon set.
const X_PATH = "M18.9 1.15h3.68l-8.04 9.19L24 22.85h-7.4l-5.8-7.58-6.64 7.58H.47l8.6-9.83L0 1.15h7.6l5.24 6.93zm-1.29 19.5h2.04L6.48 3.24H4.3z";

/** Plain share links (no JavaScript): each opens the network's share dialog for the given page. */
export default function ShareLinks({ url, title, className = "" }: { url: string; title: string; className?: string }) {
  const u = encodeURIComponent(url);
  const t = encodeURIComponent(title);
  const items = [
    { label: "Facebook", href: `https://www.facebook.com/sharer/sharer.php?u=${u}`, path: ICON_PATHS.facebook },
    { label: "LinkedIn", href: `https://www.linkedin.com/sharing/share-offsite/?url=${u}`, path: ICON_PATHS.linkedin },
    { label: "X", href: `https://twitter.com/intent/tweet?url=${u}&text=${t}`, path: X_PATH },
    { label: "Email", href: `mailto:?subject=${t}&body=${u}` },
  ];
  return (
    <div className={`flex items-center gap-4 ${className}`}>
      <span className="type-overline text-gray">Share</span>
      <ul className="flex items-center gap-2">
        {items.map((item) => (
          <li key={item.label}>
            <a
              href={item.href}
              target={item.label === "Email" ? undefined : "_blank"}
              rel="noopener noreferrer"
              aria-label={`Share on ${item.label}`}
              className="grid size-10 place-items-center border border-primary/15 text-primary/80 transition-colors hover:border-accent hover:text-accent"
            >
              {item.path ? (
                <svg viewBox="0 0 24 24" width={16} height={16} fill="currentColor" aria-hidden>
                  <path d={item.path} />
                </svg>
              ) : (
                <Mail aria-hidden size={16} />
              )}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
