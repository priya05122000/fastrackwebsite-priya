import Image from "next/image";
import Section from "@/src/components/common/Section";
import Reveal from "@/src/components/common/Reveal";
import Button from "@/src/components/common/Button";

export default function WhyChooseUs() {
  return (
    <Section spacing="default">
      <div className="grid gap-10 lg:grid-cols-2 lg:items-stretch lg:gap-16">
        <Reveal className="relative aspect-4/3 overflow-hidden bg-surface lg:aspect-auto lg:h-full">
          <Image
            src="/home/why-choose-us.webp"
            alt="Sparks from precision cutting of stainless steel"
            fill
            sizes="(min-width: 1024px) 45vw, 100vw"
            className="object-cover"
          />
        </Reveal>

        <Reveal className="flex flex-col" childrenMode stagger={0.08}>
          <p className="type-overline text-gray">About us</p>
          <h2 className="type-display-sm uppercase tracking-[0.04em]! mt-4">
            Stainless steel manufacturing &amp; fabrication expertise
          </h2>
          <p className="type-body-sm mt-5 text-gray">
            Fast Track Metallic provides stainless steel furniture and sheet metal fabrication
            solutions for commercial and industrial requirements. Our product range includes hotel
            and restaurant furniture, storage shelving, food industry equipment, retail displays and
            healthcare furniture.
          </p>
          <p className="type-body-sm mt-4 text-gray">
            Working with stainless steel and mild steel, we combine manufacturing knowledge,
            specialised equipment and practical fabrication methods to produce products suited to
            different operational environments. Our capabilities support businesses across
            hospitality, food processing, healthcare, retail and construction.
          </p>

          <div className="mt-8">
            <Button href="/about-us">About us</Button>
          </div>
        </Reveal>
      </div>
    </Section>
  );
}
