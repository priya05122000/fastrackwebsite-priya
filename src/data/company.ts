import type { Equipment, Leader } from "@/src/types";

// Copy taken from the old site (fasttrackmi.com), with typos fixed.

export const EQUIPMENT: Equipment[] = [
  {
    title: "CNC Laser Cutting",
    description: "Cuts stainless steel sheets into specified shapes and dimensions for fabrication and equipment manufacturing.",
    image: { src: "/equipment/cnc-laser-cutting.webp", alt: "CNC laser cutting head cutting a steel sheet" },
  },
  {
    title: "CNC Bending",
    description: "Forms stainless steel sheets into the required angles and profiles for furniture, kitchen equipment and other fabricated products.",
    image: { src: "/equipment/cnc-bending.webp", alt: "Operator loading a sheet into a CNC press brake" },
  },
  {
    title: "CNC Punching",
    description: "Creates accurately positioned holes and cut-outs in metal sheets to meet component and assembly requirements.",
    image: { src: "/equipment/cnc-punching.webp", alt: "CNC punched pattern in a stainless steel sheet" },
  },
  {
    title: "Laser Welding",
    description: "Joins stainless steel components using laser welding technology to support precise fabrication and product assembly.",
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
  "To be a trusted stainless steel fabrication and equipment manufacturer in the UAE, recognised for product quality, practical engineering and dependable service to businesses across different industries.";

export const MISSION =
  "To manufacture functional and durable stainless steel products that meet the operational and hygiene requirements of our customers.";

/** Second sentence of the mission, shown under it. */
export const MISSION_DETAIL =
  "We aim to achieve this through skilled fabrication, suitable materials and consistent quality standards.";

/** Year the company started (shown on the About us page). */
export const FOUNDED_YEAR = 2011;

/** Company figures (home banner and About us). */
export const STATS = [
  { label: "Team members", value: "30+" },
  { label: "Projects completed", value: "1,015+" },
  { label: "Years of experience", value: "13+" },
  { label: "Clients", value: "170+" },
];
