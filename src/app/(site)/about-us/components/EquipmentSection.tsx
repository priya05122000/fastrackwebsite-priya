import { CircleDot, Cog, Flame, Scissors, Spline, type LucideIcon } from "lucide-react";
import Section from "@/src/components/common/Section";
import SectionDecor from "@/src/components/common/SectionDecor";
import Eyebrow from "@/src/components/common/Eyebrow";
import Reveal from "@/src/components/common/Reveal";
import Button from "@/src/components/common/Button";
import { EQUIPMENT } from "@/src/data/company";

const ICONS: Record<string, LucideIcon> = {
  "CNC Laser Cutting": Scissors,
  "CNC Bending": Spline,
  "CNC Punching": CircleDot,
  "Laser Welding": Flame,
};

export default function EquipmentSection() {
  return (
    <Section spacing="default">
      <SectionDecor side="right" />
      <div>
        <Eyebrow>Our capabilities</Eyebrow>
        <h2 className="type-display-sm capitalize tracking-[0.07em]! mt-4">Metal fabrication processes</h2>
        <Reveal as="ol" variant="zoom" className="mt-16 grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-4" childrenMode stagger={0.08}>
          {EQUIPMENT.map((item, i) => {
            const Icon = ICONS[item.title] ?? Cog;
            return (
            <li key={item.title} className="flex flex-col gap-3 border-t border-line pt-8">
              <span className="type-overline text-primary">{String(i + 1).padStart(2, "0")}</span>
              <Icon aria-hidden size={44} strokeWidth={1} className="my-4 text-primary" />
              <h3 className="type-h5 capitalize tracking-[0.07em]!">{item.title}</h3>
              <p className="type-body-sm text-gray">{item.description}</p>
            </li>
            );
          })}
        </Reveal>
        <div className="mt-16 flex flex-col gap-6 border-t border-line pt-10 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="type-overline text-gray">Need a part made?</p>
            <p className="type-h4 mt-3 max-w-xl text-primary">Send us your requirement and our team will get back to you.</p>
          </div>
          <Button href="/contact-us">Send a brief</Button>
        </div>
      </div>
    </Section>
  );
}
