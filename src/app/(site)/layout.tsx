import React from "react";
import Navbar from "@/src/components/layout/Navbar";
import Footer from "@/src/components/layout/Footer";
import LenisProvider from "@/src/components/LenisProvider";
import JsonLd from "@/src/components/common/JsonLd";
import FloatingActionButtons from "@/src/components/common/FloatingActionButtons";

export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <LenisProvider>
      <JsonLd />
      <Navbar />
      <main id="main-content" className="overflow-x-clip">{children}</main>
      <Footer />
      <FloatingActionButtons />
    </LenisProvider>
  );
}
