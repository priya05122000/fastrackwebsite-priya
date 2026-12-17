import { audiowide } from "@/src/lib/font";
import Section from "@/src/components/common/Section";
import SectionDecor from "@/src/components/common/SectionDecor";
import Reveal from "@/src/components/common/Reveal";

const SECTORS = [
  "Hospitality",
  "Food service",
  "Healthcare",
  "Retail",
  "Industrial",
];

const MARQUEE_WORDS = ["Fast Track", "Metallic", "Industry", "LLP"];

export default function AboutTeaser() {
  return (
    <div className="overflow-hidden bg-surface text-primary">
      <Section spacing="default">
        <SectionDecor side="left" left="gears" />
        <div className="relative grid gap-8 lg:grid-cols-12 lg:gap-16">
          <Reveal
            className="flex flex-col gap-2 lg:col-span-4"
            childrenMode
            stagger={0.08}
          >
            <h2 className="type-overline text-primary">Metal expertise</h2>
            <p className="type-body-sm text-gray">
              Stainless steel fabrication · Mumbai
            </p>
          </Reveal>

          <Reveal className="lg:col-span-8">
            <p className="type-h3 leading-[1.45]!">
              Fast Track Metallic brings its established stainless steel
              manufacturing and sheet metal fabrication expertise to businesses
              in Mumbai. We provide commercial furniture, specialised equipment
              and fabrication solutions for hospitality, food service,
              healthcare, retail and industrial applications.
            </p>
            <ul className="mt-10 flex flex-wrap gap-x-8 gap-y-3 border-t border-primary/15 pt-6">
              {SECTORS.map((sector, i) => (
                <li
                  key={sector}
                  className="type-overline flex items-center gap-3 text-gray"
                >
                  <span className="text-primary/40">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  {sector}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </Section>
      {/* Company name scrolling slowly below the content (decorative text marquee). */}
      <div
        aria-hidden
        className="pointer-events-none -mt-6 flex w-max animate-marquee lg:-mt-10 select-none opacity-[0.06]"
      >
        {[0, 1].map((copy) => (
          <div key={copy} className="flex shrink-0">
            {MARQUEE_WORDS.map((word) => (
              <span
                key={word}
                className={`${audiowide.className} type-display-xl text-[3.5rem]! md:text-[6rem]! lg:text-[9rem]! whitespace-nowrap translate-y-[0.18em] pr-[0.6em] font-normal! uppercase leading-none tracking-[0.04em]!`}
              >
                {word}
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
