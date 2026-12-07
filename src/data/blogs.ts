import type { BlogPost } from "@/src/types";

// The old site had no blog. These three starter posts are new, general
// guidance written around Fasttrack's products. They are published so the
// blog isn't empty, but the client should review them (or set
// `is_published: false`) before launch.

const AUTHOR = "Fasttrack Team";

export const BLOGS: BlogPost[] = [
  {
    slug: "choosing-stainless-steel-for-commercial-kitchens",
    title: "Choosing Stainless Steel for Commercial Kitchens",
    excerpt:
      "Why stainless steel is the standard for hotel, restaurant and bakery kitchens, and what to look for when you order kitchen furniture.",
    image: { src: "/projects/kitchen.webp", alt: "Stainless steel commercial kitchen" },
    publishedAt: "2026-11-10",
    author: AUTHOR,
    readMinutes: 5,
    tags: ["Hospitality", "Kitchens", "Stainless Steel"],
    is_published: true,
    contentHtml: `
<p>Walk into almost any professional kitchen and you will see the same material on nearly every surface: stainless steel. That is not a style choice. It is the material that best handles heat, water, food acids and constant cleaning, day after day.</p>
<h2>Why stainless steel works in kitchens</h2>
<ul>
  <li><strong>Hygiene.</strong> A smooth, non-porous surface gives bacteria nowhere to hide and wipes clean quickly.</li>
  <li><strong>Corrosion resistance.</strong> It stands up to moisture, steam, salt and food acids that would damage painted or timber surfaces.</li>
  <li><strong>Heat tolerance.</strong> Hot pans, ovens and fryers do not warp or mark it.</li>
  <li><strong>Long life.</strong> Well-made stainless steel furniture lasts for many years, which lowers the real cost over time.</li>
</ul>
<h2>What to check before you order</h2>
<h3>1. Grade of steel</h3>
<p>Ask which grade of stainless steel will be used, especially for surfaces that touch food or sit in wet areas. Your fabricator should be able to explain why a grade suits each item.</p>
<h3>2. Welds and edges</h3>
<p>Look for smooth, continuous welds and rounded or folded edges. Gaps, sharp corners and rough seams trap dirt and are hard to clean.</p>
<h3>3. A layout that fits</h3>
<p>Standard sizes rarely fit a real kitchen perfectly. Made-to-measure tables, sinks and racks use every centimetre and keep the workflow from prep to pass smooth.</p>
<h3>4. Feet and stability</h3>
<p>Adjustable feet level each unit on sloping floors, which keeps worktops flat and water flowing to the drains.</p>
<blockquote>The right kitchen furniture is the one your team never has to think about: it fits, it cleans easily and it keeps working.</blockquote>
<h2>Planning a kitchen project?</h2>
<p>Fasttrack fabricates stainless steel kitchen furniture to your layout at our facility in Industrial Area 17, Sharjah. <a href="/contact-us#enquiry">Send us a brief</a> with your drawings or measurements and our team will help you plan it.</p>
`,
  },
  {
    slug: "caring-for-stainless-steel-furniture",
    title: "How to Care for Stainless Steel Furniture",
    excerpt:
      "Simple daily and weekly habits that keep stainless steel tables, shelving and display units looking new for years.",
    image: { src: "/projects/supermarket-rack.webp", alt: "Clean stainless steel shelving in a supermarket" },
    publishedAt: "2026-11-20",
    author: AUTHOR,
    readMinutes: 4,
    tags: ["Maintenance", "Stainless Steel"],
    is_published: true,
    contentHtml: `
<p>Stainless steel is called "stainless" for a reason, but it is not maintenance-free. A few simple habits keep it hygienic and looking its best, whether it is a kitchen table, a cold-room shelf or a supermarket display.</p>
<h2>Daily cleaning</h2>
<ul>
  <li>Wipe surfaces with warm water and a mild detergent using a soft cloth or sponge.</li>
  <li>Rinse with clean water to remove detergent residue.</li>
  <li>Dry with a clean cloth to prevent water spots, especially in hard-water areas.</li>
</ul>
<h2>Follow the grain</h2>
<p>Most stainless steel furniture has a brushed finish with a visible grain. Always wipe and polish along the grain, not across it, to avoid fine scratches and keep the finish even.</p>
<h2>What to avoid</h2>
<ul>
  <li><strong>Steel wool and wire brushes.</strong> They scratch the surface and can leave iron particles that cause rust spots.</li>
  <li><strong>Bleach and chloride cleaners.</strong> Chlorides attack the protective layer on the steel. If you must use them, rinse thoroughly straight away.</li>
  <li><strong>Leaving salt or food acids to sit.</strong> Clean up spills of brine, vinegar and citrus promptly.</li>
</ul>
<h2>Dealing with marks and tea staining</h2>
<p>Light brown marks, often called tea staining, can appear in humid or coastal areas like the UAE. They usually come off with a non-abrasive stainless steel cleaner, applied along the grain and rinsed well.</p>
<h2>Need replacements or repairs?</h2>
<p>If a unit is damaged or no longer fits how you work, we can fabricate a replacement to the same size or improve the design. <a href="/contact-us#enquiry">Get in touch</a> with our team.</p>
`,
  },
  {
    slug: "cnc-laser-cutting-explained",
    title: "CNC Laser Cutting, Bending and Welding Explained",
    excerpt:
      "A plain-English guide to the CNC processes behind precision sheet metal parts, and why they matter for quality and lead times.",
    image: { src: "/equipment/cnc-laser-cutting.webp", alt: "CNC laser cutting a metal sheet" },
    publishedAt: "2026-12-01",
    author: AUTHOR,
    readMinutes: 6,
    tags: ["Fabrication", "CNC", "Metal Services"],
    is_published: true,
    contentHtml: `
<p>Precision sheet metal fabrication turns flat sheets of steel into finished parts and products. Modern CNC (computer numerical control) machines do most of the work, following digital drawings to make every part accurately and repeatably. Here is what each step does.</p>
<h2>CNC laser cutting</h2>
<p>A focused laser beam melts through the sheet along a programmed path. It produces clean edges and fine detail with very little waste, and it can cut complex shapes that would be slow or impossible with traditional tools.</p>
<ul>
  <li>High accuracy, even on intricate profiles</li>
  <li>Clean edges that need little finishing</li>
  <li>Quick changeover between different parts</li>
</ul>
<h2>CNC punching</h2>
<p>A punch press stamps holes, slots and shapes into the sheet at high speed. It is ideal for repeated features such as perforated shelving, ventilation patterns and mounting holes.</p>
<h2>CNC bending</h2>
<p>A press brake folds the cut sheet into its final shape. CNC control sets the angle and position of every bend, so trays, panels and frames come out the same every time and fit together properly.</p>
<h2>Laser welding</h2>
<p>Laser welding joins parts with a narrow, concentrated heat source. Compared with traditional welding it causes less distortion and leaves a smoother seam, which matters for hygienic stainless steel products that must be easy to clean.</p>
<h2>Why it matters for your project</h2>
<ul>
  <li><strong>Consistency.</strong> Every unit in an order matches the drawing.</li>
  <li><strong>Faster lead times.</strong> Programs are reused, so repeat orders are quick.</li>
  <li><strong>Better finish.</strong> Accurate parts mean tighter joints and cleaner products.</li>
</ul>
<p>Fasttrack runs CNC laser cutting, bending, punching and laser welding in-house in Sharjah. <a href="/contact-us#enquiry">Send us your drawings</a> for a quote.</p>
`,
  },
];
