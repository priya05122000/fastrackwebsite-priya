// One-off: pulls the photos/logos from the old WordPress site
// (fasttrackmi.com) into public/ as WebP. Re-run with `npm run images`.
// Existing files are skipped, so it is safe to run again.
import { mkdir, writeFile, access } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const WP = "https://fasttrackmi.com/wp-content/uploads";

/** [public path (no extension), source URL, max width] */
const IMAGES = [
  // Logos + favicon (kept as PNG for crisp edges / transparency)
  ["logo/fasttrack-logo-white", `${WP}/2024/05/fasttrack-white-logo.png`, 0],
  ["logo/fasttrack-logo", "https://fasttrackmi.com/revamp/wp-content/uploads/2023/01/logo-inverse.png", 0],
  ["logo/fasttrack-icon", `${WP}/2024/05/cropped-fasttrack-faviocn.png`, 0],

  // Home
  ["home/hero-fabrication", `${WP}/2023/04/108_5-2-copyright.jpg`, 1920],
  ["home/why-choose-us", `${WP}/2024/05/fasttrack-home-why-choose-us.jpg`, 1200],
  ["common/banner", `${WP}/2023/01/title-bg-copyright.jpg`, 1920],

  // About
  ["about/intro", `${WP}/2023/02/image-103-copyright.jpg`, 1200],

  // Equipment
  ["equipment/cnc-laser-cutting", `${WP}/2022/09/cnc-laser-cutting-fast-track-metalic-.jpg`, 900],
  ["equipment/cnc-bending", `${WP}/2022/09/cnc-bending-fasttrack-metalic.jpg`, 900],
  ["equipment/cnc-punching", `${WP}/2022/09/cnc-punching-fasttrack-metalic.jpg`, 900],
  ["equipment/laser-welding", `${WP}/2022/09/laser-welding-fasttrack-metalic.jpg`, 900],

  // Projects / products
  ["projects/kitchen", `${WP}/2022/09/kitchen.jpg`, 1200],
  ["projects/supermarket-rack", `${WP}/2022/09/supermarket-rack.jpg`, 1200],
  ["projects/shopping-cart", `${WP}/2022/09/Shopping-Cart.jpg`, 1200],
  ["projects/stair", `${WP}/2022/09/stair.jpg`, 1200],
  ["projects/fabrication-1", `${WP}/2022/09/image-26-copyright.jpg`, 1200],
  ["projects/fabrication-2", `${WP}/2022/09/image-27-copyright.jpg`, 1200],
  ["projects/fabrication-3", `${WP}/2023/02/image-54-copyright.jpg`, 1200],
  ["projects/project-1", `${WP}/2024/05/project-name-1-1000x1000-1.png`, 1000],
  ["projects/project-5", `${WP}/2024/05/project-name-5-1000x1000-1.png`, 1000],

  // Client logos (need the clients' permission before going live)
  ...[
    ["spinneys", "spinneys.jpg.jpg"],
    ["nesto", "nesto.jpg"],
    ["carrefour", "carrefour.jpg"],
    ["eppco", "eppco.jpg.jpg"],
    ["enoc", "enoc.jpg.jpg"],
    ["choithram", "choithram.jpg.jpg"],
    ["almaya", "almaya.jpg"],
    ["mkm", "mkm.jpg"],
    ["k-m-trading", "k-m-trading.jpg"],
    ["ferrograte", "ferrograte.jpg"],
    ["eastern", "eastern.jpg"],
    ["al-fair", "al-fair.jpg"],
  ].map(([name, file]) => [
    `clients/${name}`,
    `${WP}/2024/05/fast-track-metalic-llc-${file}`,
    480,
  ]),
];

const PUBLIC = path.resolve(import.meta.dirname, "..", "public");

const exists = (p) => access(p).then(() => true, () => false);

for (const [name, url, maxWidth] of IMAGES) {
  const keepPng = name.startsWith("logo/");
  const out = path.join(PUBLIC, `${name}.${keepPng ? "png" : "webp"}`);
  if (await exists(out)) {
    console.log("skip", name);
    continue;
  }
  try {
    const res = await fetch(url, { headers: { "User-Agent": "Mozilla/5.0" } });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const input = Buffer.from(await res.arrayBuffer());
    let img = sharp(input);
    if (maxWidth) img = img.resize({ width: maxWidth, withoutEnlargement: true });
    const buf = keepPng
      ? await img.png({ compressionLevel: 9 }).toBuffer()
      : await img.webp({ quality: 78 }).toBuffer();
    await mkdir(path.dirname(out), { recursive: true });
    await writeFile(out, buf);
    console.log("ok  ", name, `${Math.round(buf.length / 1024)}KB`);
  } catch (err) {
    console.error("FAIL", name, url, err.message);
  }
}
