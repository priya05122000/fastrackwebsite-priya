import Image from "next/image";
import Section from "@/src/components/common/Section";
import Reveal from "@/src/components/common/Reveal";

const SECTORS = ["Hospitality", "Food service", "Healthcare", "Retail", "Industrial"];

export default function AboutTeaser() {
  return (
    <Section spacing="default" className="overflow-hidden bg-primary text-white">
      <Image
        src="/logo/fasttrack-wordmark-white.png"
        alt=""
        aria-hidden
        width={1249}
        height={250}
        className="pointer-events-none absolute inset-x-0 bottom-0 h-auto w-full translate-y-[10%] select-none opacity-[0.02]"
      />
      <div className="relative grid gap-8 lg:grid-cols-12 lg:gap-16">
        <Reveal variant="left" className="flex flex-col gap-2 lg:col-span-4" childrenMode stagger={0.08}>
          <h2 className="type-overline text-white">Metal expertise</h2>
          <p className="type-body-sm text-white/60">Stainless steel fabrication · Mumbai</p>
        </Reveal>

        <Reveal variant="right" className="lg:col-span-8">
          <p className="type-h3 leading-[1.45]!">
            Fast Track Metallic brings its established stainless steel manufacturing and sheet metal
            fabrication expertise to businesses in Mumbai. We provide commercial furniture,
            specialised equipment and fabrication solutions for hospitality, food service,
            healthcare, retail and industrial applications.
          </p>
          <ul className="mt-10 flex flex-wrap gap-x-8 gap-y-3 border-t border-white/15 pt-6">
            {SECTORS.map((sector, i) => (
              <li key={sector} className="type-overline flex items-center gap-3 text-white/70">
                <span className="text-white/40">{String(i + 1).padStart(2, "0")}</span>
                {sector}
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </Section>
  );
}
