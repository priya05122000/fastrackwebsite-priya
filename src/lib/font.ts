import { Figtree, Tenor_Sans } from "next/font/google";

// Display face: Tenor Sans (single 400 weight; headings rely on size, not bold).
export const tenorSans = Tenor_Sans({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-tenor",
  display: "swap",
});

// Body/UI face.
export const figtree = Figtree({
  subsets: ["latin"],
  variable: "--font-figtree",
  display: "swap",
});
