import { CONTACT } from "@/src/data/site";

export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://fasttrackmi.com";

/** All projects live in a section of the About page; only single projects have their own page. */
export const PROJECTS_HREF = "/about-us#projects";

export interface NavLink {
  label: string;
  href: string;
}

/** Main navigation, used by the Navbar and the Footer. */
export const NAV_LINKS: NavLink[] = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about-us" },
  { label: "Products", href: "/products" },
  { label: "Projects", href: PROJECTS_HREF },
  {label:"Blog", href:"/blog"},
  { label: "Contact", href: "/contact-us" }
  
];

export const LEGAL_LINKS: NavLink[] = [
  { label: "Privacy Policy", href: "/privacy-policy" },
  { label: "Terms & Conditions", href: "/terms-and-conditions" },
];

/** Where every "Send a brief" / enquiry CTA points. */
export const ENQUIRY_HREF = "/contact-us#enquiry";

export const TEL_HREF = `tel:${CONTACT.phone.tel}`;
export const MAILTO_HREF = `mailto:${CONTACT.email}`;
// UAE landline: WhatsApp only works if the number is WhatsApp-enabled.
// Swap in the company's WhatsApp Business number when the client confirms it.
export const WHATSAPP_HREF = `https://wa.me/${CONTACT.phone.tel.replace("+", "")}`;
