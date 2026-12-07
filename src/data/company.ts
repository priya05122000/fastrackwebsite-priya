import type { Equipment, Industry, Leader, Testimonial } from "@/src/types";

// Copy taken from the old site (fasttrackmi.com), with typos fixed.

export const INDUSTRIES: Industry[] = [
  {
    slug: "hypermarkets-supermarkets",
    title: "Hypermarkets & Supermarkets",
    description: "Shelving, display units, counters and back-of-house storage for retail floors.",
  },
  {
    slug: "hotels-bakeries",
    title: "Hotels & Bakeries",
    description: "Commercial kitchen furniture, work tables, racks and bakery equipment.",
  },
  {
    slug: "medical-pharmaceutical",
    title: "Medical & Pharmaceutical",
    description: "Hygienic, easy-to-clean stainless steel furniture for clinics, labs and pharma.",
  },
  {
    slug: "food-processing",
    title: "Food Processing",
    description: "Food-safe tables, sinks, trolleys and equipment built for wash-down areas.",
  },
  {
    slug: "metal-services",
    title: "Metal Services",
    description: "CNC laser cutting, bending, punching and laser welding to your drawings.",
  },
  {
    slug: "metal-structures",
    title: "Metal Structures",
    description: "Staircases, railings, frames and architectural metalwork for construction.",
  },
];

export const EQUIPMENT: Equipment[] = [
  {
    title: "CNC Laser Cutting",
    description: "Clean, accurate cuts in stainless and mild steel sheet, from one-off parts to production runs.",
    image: { src: "/equipment/cnc-laser-cutting.webp", alt: "CNC laser cutting head cutting a steel sheet" },
  },
  {
    title: "CNC Bending",
    description: "Repeatable press-brake bends that keep every panel, tray and frame to tolerance.",
    image: { src: "/equipment/cnc-bending.webp", alt: "Operator loading a sheet into a CNC press brake" },
  },
  {
    title: "CNC Punching",
    description: "Fast, precise perforations and cut-outs for shelving, panels and enclosures.",
    image: { src: "/equipment/cnc-punching.webp", alt: "CNC punched pattern in a stainless steel sheet" },
  },
  {
    title: "Laser Welding",
    description: "Strong, low-distortion welds with smooth seams that are easy to keep hygienic.",
    image: { src: "/equipment/laser-welding.webp", alt: "Laser welding a stainless steel joint" },
  },
];

export const LEADERS: Leader[] = [
  { name: "Prasad K Bharathan", role: "Managing Director" },
  { name: "Naveen Sudhaskar Ramachandran", role: "Managing Director" },
];

// From the old site's progress bars. Its counters (clients, years, projects)
// never rendered real numbers, so they are left out until the client
// confirms them.
export const VISION =
  "We aim to lead the industry with innovative stainless steel solutions that prioritise quality, customer satisfaction and sustainability. Integrating environmentally responsible practices into our operations, we envision a future where our stainless steel solutions meet the highest standards while contributing to a healthier planet for generations to come.";

export const MISSION =
  "Our mission is to deliver superior stainless steel solutions, meeting the highest standards of hygiene.";

// Real client quotes only, with the client's permission.
export const TESTIMONIALS: Testimonial[] = [
  {
    quote:
      "Fast Track Metallic delivered high-quality stainless steel products that met our project requirements. Their workmanship, product quality and professional service made the experience smooth and reliable.",
    // TODO: add the client's name (and company) once they approve being named.
    meta: "Restaurant industry",
  },
];
