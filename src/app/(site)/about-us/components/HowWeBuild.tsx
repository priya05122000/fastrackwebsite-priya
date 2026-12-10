import Section from "@/src/components/common/Section";
import Eyebrow from "@/src/components/common/Eyebrow";
import Reveal from "@/src/components/common/Reveal";

const STEPS = [
  { title: "Understand the requirement", description: "We consider the intended application and project specifications." },
  { title: "Select the material", description: "We focus on stainless steel solutions for commercial use." },
  { title: "Precision fabrication", description: "Cutting, bending, punching and laser welding support production." },
  { title: "Focus on function", description: "We prioritise practical use, durability and hygiene." },
];

export default function HowWeBuild() {
  return (
    <Section spacing="default">
      <div>
        <Eyebrow>Our process</Eyebrow>
        <h2 className="type-display-sm uppercase tracking-[0.04em]! mt-4">How we build</h2>
        <Reveal as="ol" variant="left" className="mt-10" childrenMode stagger={0.08}>
          {STEPS.map((item, i) => (
            <li
              key={item.title}
              className="grid grid-cols-[3.5rem_1fr] gap-x-4 gap-y-2 border-b border-line py-6 last:border-b-0 md:grid-cols-[8rem_1fr_1.15fr] md:items-center md:gap-8"
            >
              <span className="type-h4 text-gray">{String(i + 1).padStart(2, "0")}</span>
              <h3 className="type-h4 uppercase tracking-[0.04em]!">{item.title}</h3>
              <p className="type-body-sm text-gray col-start-2 md:col-start-auto">{item.description}</p>
            </li>
          ))}
        </Reveal>
      </div>
    </Section>
  );
}
