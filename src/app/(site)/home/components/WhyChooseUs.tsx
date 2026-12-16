import Image from "next/image";
import Section from "@/src/components/common/Section";
import Reveal from "@/src/components/common/Reveal";
import Button from "@/src/components/common/Button";

/** Home "About us": navy band, logo mark left, text centre, portrait photo right with a rotating tagline ring. */
export default function WhyChooseUs() {
  return (
    <Section spacing="default" className="overflow-x-clip bg-primary text-white">
      <div className="grid gap-12 lg:grid-cols-12 lg:items-center lg:gap-12">
        {/* Logo mark, top-left */}
        <Reveal variant="zoom" className="hidden lg:col-span-2 lg:block lg:self-start">
          <Image
            src="/logo/fasttrack-icon-white.png"
            alt=""
            aria-hidden
            width={193}
            height={219}
            sizes="96px"
            className="h-auto w-24 opacity-30 brightness-0 invert"
          />
        </Reveal>

        <Reveal className="flex flex-col lg:col-span-5" childrenMode stagger={0.08}>
          <p className="type-overline text-white/60">About us</p>
          <h2 className="type-display-sm capitalize tracking-[0.07em]! mt-4">
            Stainless steel manufacturing &amp; fabrication expertise
          </h2>
          <span aria-hidden className="mt-5 h-0.5 w-20 bg-white" />
          <p className="type-body mt-8 text-white/80">
            Fast Track Metallic provides stainless steel furniture and sheet metal fabrication
            solutions for commercial and industrial requirements. Our product range includes hotel
            and restaurant furniture, storage shelving, food industry equipment, retail displays and
            healthcare furniture.
          </p>
          <p className="type-body mt-5 text-white/80">
            Working with stainless steel and mild steel, we combine manufacturing knowledge,
            specialised equipment and practical fabrication methods to produce products suited to
            different operational environments. Our capabilities support businesses across
            hospitality, food processing, healthcare, retail and construction.
          </p>
          <div className="mt-8">
            <Button href="/about-us" variant="light">About us</Button>
          </div>
        </Reveal>

        <Reveal className="relative mx-auto w-full max-w-md lg:col-span-5">
          <div className="relative aspect-4/5 overflow-hidden">
            <Image
              src="/home/why-choose-us-real.webp"
              alt="Stainless steel seafood display counter fabricated by Fasttrack"
              fill
              sizes="(min-width: 1024px) 35vw, 90vw"
              className="object-cover"
            />
          </div>

          {/* Rotating tagline ring on the top-right corner */}
          <Image
            src="/about/elegance.png"
            alt=""
            aria-hidden
            width={288}
            height={288}
            className="absolute -top-10 -right-6 size-28 animate-[spin_24s_linear_infinite] motion-reduce:animate-none sm:-right-10 sm:size-32"
          />
        </Reveal>
      </div>
    </Section>
  );
}
