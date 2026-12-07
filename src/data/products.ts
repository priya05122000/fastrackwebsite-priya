import type { Product } from "@/src/types";

// The five ranges from the old site's "What we offer" section. The old site
// only had titles (its "Read More" links went nowhere), so the descriptions,
// features and applications below are new copy for the client to review.

export const PRODUCTS: Product[] = [
  {
    slug: "hotels-restaurant-furniture",
    title: "Hotels & Restaurant Furniture",
    summary:
      "Commercial kitchen furniture built for busy hotel and restaurant kitchens: work tables, sinks, racks and counters.",
    description: [
      "Hotel and restaurant kitchens run hard, all day. Our stainless steel kitchen furniture is fabricated to stand up to heat, moisture and constant cleaning, while keeping surfaces smooth and hygienic.",
      "Every piece is made to your layout, so tables, sinks and racks fit the space exactly and work around your equipment and workflow.",
    ],
    image: { src: "/projects/kitchen.webp", alt: "Stainless steel commercial kitchen with work tables and racks" },
    features: [
      "Food-grade stainless steel throughout",
      "Made-to-measure to fit your kitchen layout",
      "Smooth welded seams that are easy to clean",
      "Adjustable feet for uneven floors",
    ],
    applications: ["Work tables and prep counters", "Single and double sinks", "Wall shelves and overshelves", "Pass-through and service counters"],
    industries: ["hotels-bakeries", "food-processing"],
  },
  {
    slug: "stainless-steel-storage-shelving",
    title: "Stainless Steel Storage Shelving",
    summary:
      "Strong, corrosion-resistant shelving for cold rooms, dry stores, warehouses and back-of-house storage.",
    description: [
      "Storage has to carry heavy loads in cold, wet or busy areas without rusting or sagging. Our stainless steel shelving is built for exactly that, from walk-in cold rooms to dry stores and warehouses.",
      "Shelving is made in the sizes and shelf spacing you need, with solid or perforated shelves depending on airflow and load.",
    ],
    image: { src: "/projects/supermarket-rack.webp", alt: "Stainless steel produce shelving in a supermarket" },
    features: [
      "Corrosion-resistant for cold rooms and wet areas",
      "Solid, perforated or slotted shelf options",
      "Heavy-duty load capacity",
      "Custom heights, widths and shelf spacing",
    ],
    applications: ["Cold rooms and freezers", "Dry stores", "Warehouse and back-of-house storage", "Retail stock rooms"],
    industries: ["hypermarkets-supermarkets", "food-processing", "hotels-bakeries"],
  },
  {
    slug: "food-industries-equipment",
    title: "Food Industries Equipment",
    summary:
      "Hygienic stainless steel equipment for food production, bakeries and processing lines.",
    description: [
      "In food production, hygiene comes first. We fabricate stainless steel equipment that is easy to wash down, resists corrosion and keeps product contact surfaces clean.",
      "From bakery racks and trolleys to processing tables and sinks, each item is built around your production line and the standards you need to meet.",
    ],
    image: { src: "/home/why-choose-us.webp", alt: "Precision cutting of stainless steel for food equipment" },
    features: [
      "Wash-down friendly, hygienic finish",
      "Rounded edges and welded joints with no dirt traps",
      "Built around your production line",
      "Fabricated to ISO standards",
    ],
    applications: ["Bakery racks and trolleys", "Processing and packing tables", "Sinks and wash stations", "Ingredient bins and carts"],
    industries: ["food-processing", "hotels-bakeries"],
  },
  {
    slug: "retail-furniture-displays",
    title: "Retail Furniture & Displays",
    summary:
      "Durable display units, counters, gondolas and trolleys for supermarkets, hypermarkets and retail stores.",
    description: [
      "Retail fixtures need to look good on day one and still look good years later. Our stainless steel and mixed-material display units are built to take daily customer traffic and restocking.",
      "We have supplied display units, shelving and trolleys to leading hypermarket and supermarket chains across the UAE, and every unit is made to suit your store layout and brand.",
    ],
    image: { src: "/projects/project-1.webp", alt: "Stainless steel and timber produce display unit in a supermarket" },
    features: [
      "Stainless steel with timber or glass options",
      "Designed for daily customer traffic",
      "Modular units for flexible store layouts",
      "Matched to your store branding",
    ],
    applications: ["Fruit and vegetable displays", "Checkout and service counters", "Gondolas and wall shelving", "Shopping trolleys and baskets"],
    industries: ["hypermarkets-supermarkets"],
  },
  {
    slug: "healthcare-furniture",
    title: "Healthcare Furniture",
    summary:
      "Easy-to-sanitise stainless steel furniture for hospitals, clinics, laboratories and pharmaceutical facilities.",
    description: [
      "Healthcare spaces need furniture that can be cleaned and disinfected again and again without wearing out. Stainless steel is the natural choice, and we build it with smooth surfaces and minimal joints.",
      "We make trolleys, tables, cabinets and shelving to the sizes your wards, labs and clean rooms need.",
    ],
    image: { src: "/equipment/laser-welding.webp", alt: "Smooth laser-welded stainless steel seam" },
    features: [
      "Smooth, non-porous surfaces for disinfection",
      "Minimal joints and crevices",
      "Resistant to cleaning chemicals",
      "Custom sizes for wards, labs and clean rooms",
    ],
    applications: ["Instrument and dressing trolleys", "Lab benches and work tables", "Storage cabinets and shelving", "Scrub sinks"],
    industries: ["medical-pharmaceutical"],
  },
];
