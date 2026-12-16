import type { Metadata, Viewport } from "next";
import "./globals.css";
import { Toaster } from "react-hot-toast";
import { figtree, raleway } from "../lib/font";
import { baseOpenGraph, DEFAULT_OG_IMAGE } from "../lib/seo";
import { SITE_URL } from "../lib/site-links";
import { SITE_DESCRIPTION, SITE_NAME } from "../data/site";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${SITE_NAME} | Precision Sheet Metal Fabrication, Sharjah`,
    template: `%s | Fasttrack Metallic`,
  },
  description: SITE_DESCRIPTION,
  keywords: [
    "sheet metal fabrication Sharjah",
    "stainless steel fabrication UAE",
    "stainless steel kitchen furniture",
    "supermarket display units UAE",
    "stainless steel shelving",
    "CNC laser cutting Sharjah",
    "Fasttrack Metallic",
  ],
  authors: [{ name: SITE_NAME, url: SITE_URL }],
  robots: { index: true, follow: true, googleBot: { index: true, follow: true } },
  // Pages that set their own `openGraph` must spread `baseOpenGraph` too;
  // see src/lib/seo.ts (pageMetadata does this for you).
  openGraph: baseOpenGraph,
  twitter: {
    card: "summary_large_image",
    images: [DEFAULT_OG_IMAGE.url],
  },
};

export const viewport: Viewport = {
  themeColor: "#040286",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${raleway.variable} ${figtree.variable}`}>
      <body className="antialiased overflow-x-hidden">
        {children}
        <Toaster
          position="top-center"
          toastOptions={{
            duration: 4000,
            style: { background: "var(--color-primary)", color: "#fff", fontSize: "14px" },
          }}
        />
      </body>
    </html>
  );
}
