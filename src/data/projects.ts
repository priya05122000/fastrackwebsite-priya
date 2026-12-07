import type { Project, ProjectCategory } from "@/src/types";

export const PROJECT_CATEGORIES: ProjectCategory[] = [
  "Architecture",
  "Food",
  "Healthcare",
  "Hotels & Restaurant",
  "Retail",
];

// The old site's portfolio used the WordPress theme's demo items (oil
// refinery, offshore platform, windmill…) with placeholder titles, so these
// are built from the photos of Fasttrack's own work instead. Replace the
// titles/summaries with real project names (client, location, year) when
// the client provides them. Descriptions and scope describe what the photos
// show; check them with the client before launch.
export const PROJECTS: Project[] = [
  {
    slug: "commercial-kitchen-fit-out",
    title: "Commercial Kitchen Fit-Out",
    category: "Hotels & Restaurant",
    summary: "Full stainless steel kitchen line: work tables, sinks, overshelves and racking.",
    image: { src: "/projects/kitchen.webp", alt: "Stainless steel commercial kitchen fit-out" },
    material: "Stainless steel",
    product: "hotels-restaurant-furniture",
    description: [
      "A complete stainless steel line for a busy commercial kitchen, made to the room's measurements so every table, sink and shelf lines up along the walls.",
      "Every surface is easy to wipe down and keep hygienic, with smooth welded seams and no gaps where food or water can collect.",
    ],
    scope: ["Work tables with undershelves", "Single and double bowl sinks", "Wall-mounted overshelves", "Storage racking"],
  },
  {
    slug: "produce-display-units",
    title: "Produce Display Units",
    category: "Retail",
    summary: "Stainless steel and timber fruit and vegetable displays for a hypermarket floor.",
    image: { src: "/projects/project-1.webp", alt: "Stepped produce display units in a supermarket" },
    material: "Stainless steel and timber",
    product: "retail-furniture-displays",
    description: [
      "Fruit and vegetable displays for a hypermarket floor, combining stainless steel frames with warm timber shelves.",
      "The stepped layout puts fresh produce at an easy reach and viewing angle for shoppers, while the steel frames stand up to daily restocking and cleaning.",
    ],
    scope: ["Stepped produce displays", "Stainless steel frames", "Timber shelf boards", "Layout to suit the store floor"],
  },
  {
    slug: "supermarket-produce-shelving",
    title: "Supermarket Produce Shelving",
    category: "Retail",
    summary: "Tiered produce shelving built to carry heavy loads and daily restocking.",
    image: { src: "/projects/supermarket-rack.webp", alt: "Produce shelving stocked with fruit in a supermarket" },
    material: "Stainless steel",
    product: "retail-furniture-displays",
    description: [
      "Tiered shelving for a supermarket's produce section, built to carry heavy loads and handle constant restocking.",
      "Stainless steel keeps the shelving clean-looking and corrosion-free in a cool, humid produce area.",
    ],
    scope: ["Tiered produce shelving", "Heavy-duty shelf supports", "Made-to-measure runs"],
  },
  {
    slug: "stainless-steel-trolleys",
    title: "Stainless Steel Trolleys",
    category: "Retail",
    summary: "Nesting stainless steel shopping trolleys for retail chains.",
    image: { src: "/projects/shopping-cart.webp", alt: "Row of stainless steel shopping trolleys" },
    material: "Stainless steel",
    product: "retail-furniture-displays",
    description: [
      "Shopping trolleys for retail chains, in stainless steel that keeps its finish through years of daily use indoors and out.",
      "The trolleys nest neatly into each other, so they store in a compact line at store entrances.",
    ],
    scope: ["Nesting shopping trolleys", "Stainless steel baskets and frames"],
  },
  {
    slug: "modular-display-steps",
    title: "Modular Display Steps",
    category: "Retail",
    summary: "Stepped display units with stainless steel frames and timber shelves.",
    image: { src: "/projects/project-5.webp", alt: "Stepped stainless steel and timber display unit" },
    material: "Stainless steel and timber",
    product: "retail-furniture-displays",
    description: [
      "Stepped display units with stainless steel frames and timber shelves, designed to be arranged in different layouts on the shop floor.",
      "The modular design lets the store reconfigure displays as ranges and seasons change.",
    ],
    scope: ["Modular stepped display units", "Stainless steel frames", "Timber shelves"],
  },
  {
    slug: "steel-staircase",
    title: "Steel Staircase",
    category: "Architecture",
    summary: "Architectural staircase with steel stringers and stainless steel railings.",
    image: { src: "/projects/stair.webp", alt: "Modern steel staircase with stainless railings" },
    material: "Steel and stainless steel",
    description: [
      "An architectural staircase with steel stringers and stainless steel railings, fabricated in our workshop and finished for a clean, modern look.",
      "Accurate cutting and bending keep each part to size, so the staircase fits the space as drawn.",
    ],
    scope: ["Steel stringers", "Stainless steel railings", "Workshop fabrication and finishing"],
  },
  {
    slug: "food-processing-equipment",
    title: "Food Processing Equipment",
    category: "Food",
    summary: "Precision-cut stainless steel parts for food production equipment.",
    image: { src: "/home/why-choose-us.webp", alt: "Sparks from cutting stainless steel parts" },
    material: "Stainless steel",
    product: "food-industries-equipment",
    description: [
      "Precision-cut stainless steel parts for food production equipment, made on our CNC laser cutting line.",
      "Food-grade stainless steel and accurate, clean cuts help the finished equipment meet the hygiene standards food production demands.",
    ],
    scope: ["CNC laser-cut stainless steel parts", "Components for food production equipment"],
  },
  {
    slug: "laser-welded-assemblies",
    title: "Laser-Welded Assemblies",
    category: "Healthcare",
    summary: "Smooth laser-welded stainless steel assemblies for hygienic environments.",
    image: { src: "/equipment/laser-welding.webp", alt: "Close-up of a laser-welded stainless steel joint" },
    material: "Stainless steel",
    product: "healthcare-furniture",
    description: [
      "Stainless steel assemblies joined by laser welding, for environments where hygiene comes first.",
      "Laser welding gives strong joints with smooth, low-distortion seams that are easy to clean.",
    ],
    scope: ["Laser-welded stainless steel assemblies", "Smooth, cleanable seams"],
  },
  {
    slug: "cnc-punched-panels",
    title: "CNC Punched Panels",
    category: "Architecture",
    summary: "Perforated stainless steel panels cut and punched on our CNC line.",
    image: { src: "/equipment/cnc-punching.webp", alt: "CNC punched stainless steel panel" },
    material: "Stainless steel",
    product: "stainless-steel-storage-shelving",
    description: [
      "Perforated stainless steel panels, cut and punched on our CNC line.",
      "CNC punching repeats the same pattern accurately across every panel, for a consistent finish.",
    ],
    scope: ["CNC punched perforated panels", "Cut-outs to drawing"],
  },
];
