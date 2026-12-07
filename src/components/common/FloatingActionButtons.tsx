import { Mail, MessageCircle, Phone } from "lucide-react";
import { MAILTO_HREF, TEL_HREF, WHATSAPP_HREF } from "@/src/lib/site-links";

const ACTIONS = [
  { label: "Chat on WhatsApp", href: WHATSAPP_HREF, Icon: MessageCircle, external: true },
  { label: "Call us", href: TEL_HREF, Icon: Phone, external: false },
  { label: "Email us", href: MAILTO_HREF, Icon: Mail, external: false },
];

/** Quick-contact dock fixed to the bottom-right corner. */
export default function FloatingActionButtons() {
  return (
    <nav
      aria-label="Quick contact"
      className="fixed right-4 bottom-4 z-40 flex flex-col gap-2 sm:right-6 sm:bottom-6"
    >
      {ACTIONS.map(({ label, href, Icon, external }) => (
        <a
          key={label}
          href={href}
          aria-label={label}
          title={label}
          {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
          className="grid size-12 place-items-center bg-primary text-white ring-1 ring-white/25 shadow-lg shadow-black/25 transition-colors hover:bg-charcoal clip-corner-sm"
        >
          <Icon aria-hidden size={20} />
        </a>
      ))}
    </nav>
  );
}
