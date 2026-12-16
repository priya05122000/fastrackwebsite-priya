import Section from "@/src/components/common/Section";
import Eyebrow from "@/src/components/common/Eyebrow";
import Reveal from "@/src/components/common/Reveal";
import { EQUIPMENT } from "@/src/data/company";

export default function EquipmentSection() {
  return (
    <Section spacing="default">
      <div>
        <Eyebrow>Our capabilities</Eyebrow>
        <h2 className="type-display-sm capitalize tracking-[0.07em]! mt-4">Metal fabrication processes</h2>
        <Reveal as="ol" variant="zoom" className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6" childrenMode stagger={0.08}>
          {EQUIPMENT.map((item, i) => (
            <li key={item.title} className="flex flex-col gap-2 border-t border-line pt-5">
              <span className="type-overline text-gray">{String(i + 1).padStart(2, "0")}</span>
              <h3 className="type-h5 capitalize tracking-[0.07em]!">{item.title}</h3>
              <p className="type-body-sm text-gray">{item.description}</p>
            </li>
          ))}
        </Reveal>
      </div>
    </Section>
  );
}
