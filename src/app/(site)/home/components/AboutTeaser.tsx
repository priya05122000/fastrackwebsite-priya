import Section from "@/src/components/common/Section";
import Reveal from "@/src/components/common/Reveal";

export default function AboutTeaser() {
  return (
    <Section spacing="default" className="bg-primary text-white">
      <div className="grid gap-8 lg:grid-cols-12 lg:gap-16">
        <Reveal className="flex flex-col gap-2 lg:col-span-4" childrenMode stagger={0.08}>
          <h2 className="type-overline text-white">Metal expertise</h2>
          <p className="type-body-sm text-white/60">Stainless steel fabrication · Mumbai</p>
        </Reveal>

        <Reveal className="lg:col-span-8">
          <p className="type-h3 leading-[1.45]!">
            Fast Track Metallic brings its established stainless steel manufacturing and sheet metal
            fabrication expertise to businesses in Mumbai. We provide commercial furniture,
            specialised equipment and fabrication solutions for hospitality, food service,
            healthcare, retail and industrial applications.
          </p>
        </Reveal>
      </div>
    </Section>
  );
}
