import Image from "next/image";
import Section from "@/src/components/common/Section";
import Reveal from "@/src/components/common/Reveal";
import RollingNumber from "@/src/components/common/RollingNumber";
import { FOUNDED_YEAR } from "@/src/data/company";

/** About page intro: white band, photo left, text right. */
export default function AboutIntro() {
  return (
    <Section className="page-top flex min-h-svh items-center pb-16 md:pb-20 [&>div]:w-full">
      <div className="grid gap-10 lg:grid-cols-12 lg:items-center lg:gap-8">
        {/* Two overlapping photos; the founding year counts up at the corner of the first one. */}
        <Reveal className="relative w-full pt-16 pb-20 lg:col-span-6 lg:max-w-[calc((100svh-23rem)/0.78)]">
          <div className="relative aspect-square w-[78%] bg-surface">
            <Image
              src="/about/intro-1.webp"
              alt="Stainless steel preparation counter with sink and drawers fabricated by Fasttrack"
              fill
              priority
              sizes="(min-width: 1024px) 38vw, 75vw"
              className="object-cover"
            />
            <div className="absolute top-0 right-0  z-10 translate-x-[38%] translate-y-[-50%] leading-none">
              <p className="type-display-xl font-sans! font-bold! text-primary text-[clamp(52px,7.5vw,104px)]! drop-shadow-[5px_8px_5px_rgb(150_156_190/0.75)]">
                <RollingNumber value={String(FOUNDED_YEAR)} />
              </p>
              <p className="type-overline mt-2 text-right text-gray">Start in</p>
            </div>
          </div>
          <div className="absolute right-0 bottom-0 aspect-square w-[66%] overflow-hidden border-8 border-white bg-surface">
            <Image
              src="/about/intro-2.webp"
              alt="Stainless steel commercial kitchen line with extraction hood"
              fill
              sizes="(min-width: 1024px) 32vw, 65vw"
              className="object-cover"
            />
          </div>
        </Reveal>

        <Reveal className="flex flex-col lg:col-span-6 lg:col-start-7" childrenMode stagger={0.08}>
          <p className="type-overline text-gray">Fast Track Metallic · About us</p>
          <h1 className="type-display-md capitalize tracking-[0.07em]! mt-4">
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
