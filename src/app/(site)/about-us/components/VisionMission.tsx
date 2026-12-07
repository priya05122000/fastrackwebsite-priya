import Image from "next/image";
import Section from "@/src/components/common/Section";
import Eyebrow from "@/src/components/common/Eyebrow";
import Reveal from "@/src/components/common/Reveal";
import { MISSION, VISION } from "@/src/data/company";

// The three priorities named in the vision statement.
const PRIORITIES = [
  { title: "Quality", text: "The highest standards in every product" },
  { title: "Customers", text: "Solutions built around client needs" },
  { title: "Sustainability", text: "Environmentally responsible practices" },
];

export default function VisionMission() {
  return (
    <Section spacing="default" className="bg-primary text-white">
      <div className="grid gap-12 lg:grid-cols-12 lg:items-center lg:gap-16">
        <Reveal className="relative aspect-4/3 overflow-hidden lg:col-span-5 lg:aspect-4/5">
          <Image
            src="/projects/kitchen.webp"
            alt="Stainless steel commercial kitchen fabricated by Fasttrack"
            fill
            sizes="(min-width: 1024px) 40vw, 100vw"
            className="object-cover"
          />
        </Reveal>

        <Reveal className="flex flex-col lg:col-span-6 lg:col-start-7" childrenMode stagger={0.08}>
          <Eyebrow tone="dark">Our mission</Eyebrow>
          <h2 className="type-display-sm uppercase tracking-[0.04em]! mt-4">
            {MISSION.replace(/^Our mission is to /, "To ")}
          </h2>

          <Eyebrow tone="dark" className="mt-10">Our vision</Eyebrow>
          <p className="type-body-sm mt-4 text-white/70">{VISION}</p>

          <dl className="mt-10 grid grid-cols-1 gap-6 border-t border-white/15 pt-8 sm:grid-cols-3">
            {PRIORITIES.map((item) => (
              <div key={item.title} className="flex flex-col gap-2">
                <dt className="type-h4 uppercase tracking-[0.04em]!">{item.title}</dt>
                <dd className="type-overline text-white/60">{item.text}</dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </div>
    </Section>
  );
}
