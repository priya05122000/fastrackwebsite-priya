import Image from "next/image";
import Section from "@/src/components/common/Section";
import Reveal from "@/src/components/common/Reveal";
import { SITE_TAGLINE } from "@/src/data/site";

// Tagline around a circle: "STAINLESS. STRONG. STYLISH. ·"
const RING_TEXT = `${SITE_TAGLINE.toUpperCase()} · `;

export default function AboutIntro() {
  return (
    <Section className="page-top bg-primary pb-12 text-white md:pb-16 lg:pb-20">
      <div className="grid gap-12 lg:grid-cols-12 lg:items-center lg:gap-16">
        <Reveal className="flex flex-col lg:col-span-6" childrenMode stagger={0.08}>
          <h1 className="type-display-md uppercase tracking-[0.04em]!">About us</h1>
          <span aria-hidden className="mt-5 h-0.5 w-20 bg-white" />
          <p className="type-body mt-8 text-white/80">
            Fasttrack Metallic Ind. L.L.C is your destination for premium stainless steel solutions.
            Catering to a diverse range of industries, including food, hospitality, healthcare and
            construction, we provide innovative and durable stainless steel solutions that
            prioritise both functionality and aesthetics.
          </p>
          <p className="type-body mt-5 text-white/80">
            We specialise in crafting high-quality stainless steel furniture, tailored to meet the
            demands of environments where hygiene is paramount. Our commitment to excellence is
            reflected in our adherence to ISO standards, ensuring that every product we deliver is
            of the highest quality.
          </p>
        </Reveal>

        <Reveal className="relative mx-auto w-full max-w-md lg:col-span-5 lg:col-start-8">
          <div className="relative aspect-4/5 overflow-hidden">
            <Image
              src="/about/intro.webp"
              alt="Fabricator grinding a steel part in the workshop"
              fill
              sizes="(min-width: 1024px) 35vw, 90vw"
              className="object-cover"
            />
          </div>

          {/* Rotating tagline ring on the top-right corner */}
          <svg
            viewBox="0 0 120 120"
            aria-hidden
            className="absolute -top-10 -right-6 size-28 animate-[spin_24s_linear_infinite] text-white motion-reduce:animate-none sm:-right-10 sm:size-32"
          >
            <defs>
              <path id="about-ring" d="M60,60 m-46,0 a46,46 0 1,1 92,0 a46,46 0 1,1 -92,0" />
            </defs>
            <text className="fill-current text-[10px] tracking-[0.3em] font-sans">
              <textPath href="#about-ring">{RING_TEXT}</textPath>
            </text>
          </svg>
        </Reveal>
      </div>
    </Section>
  );
}
