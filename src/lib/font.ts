import { Audiowide, Fahkwang, Figtree, Jost, Josefin_Sans, Montserrat, Plus_Jakarta_Sans, Raleway, Tenor_Sans } from "next/font/google";

// Previously used, kept for switching back: Jost.
export const jost = Jost({
  subsets: ["latin"],
  variable: "--font-jost",
  display: "swap",
});

// Previously used, kept for switching back: Josefin Sans.
export const josefin = Josefin_Sans({
  subsets: ["latin"],
  variable: "--font-josefin",
  display: "swap",
});

// Previously used, kept for switching back: Fahkwang.
export const fahkwang = Fahkwang({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-fahkwang",
  display: "swap",
});

// Previously used, kept for switching back: Raleway.
export const raleway = Raleway({
  subsets: ["latin"],
  variable: "--font-raleway",
  display: "swap",
});

// Previously used, kept for switching back: Plus Jakarta Sans.
export const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  display: "swap",
});

// Previous display face, kept for switching back: Montserrat.
export const montserrat = Montserrat({
  subsets: ["latin"],
  variable: "--font-montserrat",
  display: "swap",
});

// Previously used, kept for switching back: Tenor Sans.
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

// Wide, bold display face used only for the decorative company-name marquee in the home About
// teaser. Audiowide ships a single (regular) weight, which is already heavy.
export const audiowide = Audiowide({
  subsets: ["latin"],
  weight: "400",
  display: "swap",
});
