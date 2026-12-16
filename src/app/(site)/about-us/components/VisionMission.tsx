import Image from "next/image";
import Section from "@/src/components/common/Section";
import Eyebrow from "@/src/components/common/Eyebrow";
import Reveal from "@/src/components/common/Reveal";
import { MISSION, MISSION_DETAIL, VISION } from "@/src/data/company";

// The three values listed under the vision and mission.
const PRIORITIES = [
  { title: "Quality", text: "Quality standards maintained across every product." },
  { title: "Customer focus", text: "Solutions developed around project requirements." },
  { title: "Sustainability", text: "Responsible approaches to materials and production." },
];

export default function VisionMission() {
  return (
    <Section spacing="default" className="bg-primary text-white">
      <div className="grid gap-12 lg:grid-cols-12 lg:items-center lg:gap-16">
        <Reveal className="relative aspect-4/3 overflow-hidden lg:col-span-5 lg:aspect-4/5">
          <Image
            src="/about/mission-kitchen.webp"
            alt="Stainless steel commercial kitchen with hood and hanging pans, fabricated by Fasttrack"
            fill
            sizes="(min-width: 1024px) 40vw, 100vw"
            className="object-cover"
          />
        </Reveal>

        <Reveal className="flex flex-col lg:col-span-6 lg:col-start-7" childrenMode stagger={0.08}>
          <Eyebrow tone="dark">Our mission</Eyebrow>
          <h2 className="type-h3 capitalize tracking-[0.07em]! mt-4 leading-[1.35]!">{MISSION}</h2>
          <p className="type-body-sm mt-6 text-white/70">{MISSION_DETAIL}</p>

          <Eyebrow tone="dark" className="mt-10">Our vision</Eyebrow>
          <p className="type-body-sm mt-4 text-white/70">{VISION}</p>

          <dl className="mt-10 grid grid-cols-1 gap-6 border-t border-white/15 pt-8 sm:grid-cols-3 sm:gap-8">
            {PRIORITIES.map((item) => (
              <div key={item.title} className="flex flex-col gap-2">
                <dt className="type-h5 capitalize tracking-[0.07em]!">{item.title}</dt>
                <dd className="type-body-sm text-white/60">{item.text}</dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </div>
    </Section>
  );
}
