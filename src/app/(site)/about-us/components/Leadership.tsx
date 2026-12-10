import Section from "@/src/components/common/Section";
import Eyebrow from "@/src/components/common/Eyebrow";
import Reveal from "@/src/components/common/Reveal";
import { LEADERS } from "@/src/data/company";

export default function Leadership() {
  return (
    <Section spacing="default" className="bg-surface">
      <Eyebrow>Leadership</Eyebrow>
      <h2 className="type-display-sm uppercase tracking-[0.04em]! mt-4">Led by people who know metal</h2>
      <Reveal as="ul" variant="zoom" className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6" childrenMode stagger={0.08}>
        {LEADERS.map((leader) => (
          <li key={leader.name} className="flex flex-col gap-2 border-t border-line pt-5">
            <h3 className="type-h5 uppercase tracking-[0.04em]!">{leader.name}</h3>
            <p className="type-body-sm text-gray">{leader.role}</p>
          </li>
        ))}
      </Reveal>
    </Section>
  );
}
