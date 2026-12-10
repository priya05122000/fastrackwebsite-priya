import Image from "next/image";
import Section from "@/src/components/common/Section";
import Reveal from "@/src/components/common/Reveal";

/** About page intro: white band, photo left, text right. */
export default function AboutIntro() {
  return (
    <Section className="page-top pb-16 md:pb-20">
      <div className="grid gap-10 lg:grid-cols-12 lg:items-center lg:gap-16">
        <Reveal variant="left" className="relative aspect-4/5 overflow-hidden bg-surface lg:col-span-5">
          <Image
            src="/about/intro.webp"
            alt="Fabricator grinding a steel part in the workshop"
            fill
            priority
            sizes="(min-width: 1024px) 40vw, 100vw"
            className="object-cover"
          />
        </Reveal>

        <Reveal variant="right" className="flex flex-col lg:col-span-6 lg:col-start-7" childrenMode stagger={0.08}>
          <p className="type-overline text-gray">Fast Track Metallic · About us</p>
          <h1 className="type-display-md uppercase tracking-[0.04em]! mt-4">
            We make stainless steel work for business.
          </h1>
          <p className="type-body mt-6 text-gray">
            Fast Track Metallic provides stainless steel furniture, commercial equipment and sheet
            metal fabrication solutions for hospitality, food, healthcare and retail applications.
            Our work combines practical functionality with fabrication capabilities suited to
            everyday business requirements.
          </p>
        </Reveal>
      </div>
    </Section>
  );
}
