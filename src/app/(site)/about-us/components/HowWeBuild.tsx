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
        <h2 className="type-display-sm capitalize tracking-[0.07em]! mt-4">How we build</h2>
        <Reveal as="ol" className="mt-14 grid gap-6 md:grid-cols-2" childrenMode stagger={0.08}>
          {STEPS.map((item, i) => (
            <li
              key={item.title}
              className="group flex gap-6 border-t-2 border-primary bg-surface p-8 transition-colors duration-300 hover:bg-primary hover:text-white lg:gap-8 lg:p-10"
            >
              <span className="type-display-md shrink-0 tabular-nums leading-none text-primary/30 transition-colors duration-300 group-hover:text-white/50">
                {String(i + 1).padStart(2, "0")}
              </span>
              <div className="flex flex-col gap-3">
                <h3 className="type-h3 capitalize tracking-[0.07em]! transition-colors duration-300 group-hover:text-white">{item.title}</h3>
                <p className="type-body text-gray transition-colors duration-300 group-hover:text-white/80">
                  {item.description}
                </p>
              </div>
            </li>
          ))}
        </Reveal>
      </div>
    </Section>
  );
}
