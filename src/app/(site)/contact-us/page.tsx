import { Mail, MapPin, Phone } from "lucide-react";
import Section from "@/src/components/common/Section";
import SectionDecor from "@/src/components/common/SectionDecor";
import Eyebrow from "@/src/components/common/Eyebrow";
import Reveal from "@/src/components/common/Reveal";
import EnquiryForm from "@/src/components/common/EnquiryForm";
import { getProducts } from "@/src/service/products";
import { CONTACT, WORKING_HOURS } from "@/src/data/site";
import { MAILTO_HREF, TEL_HREF } from "@/src/lib/site-links";
import { pageMetadata } from "@/src/lib/seo";

export const metadata = pageMetadata({
  title: "Contact Fast Track Metallic | Mumbai",
  description:
    "Contact Fast Track Metallic for enquiries about stainless steel products, commercial equipment and sheet metal fabrication in Mumbai.",
  path: "/contact-us",
  exact: true,
});

const titleClass = "type-h4 capitalize tracking-[0.07em]!";
const textClass = "type-body-sm text-gray";

export default async function ContactPage() {
  const { data: products } = await getProducts();
  return (
    <>
      {/* Intro */}
      <Section className="page-top pb-12 lg:pb-16">
        <SectionDecor side="right" />
        <Reveal className="flex flex-col gap-4" childrenMode stagger={0.08}>
          <Eyebrow>Fast Track Metallic · Contact</Eyebrow>
          <h1 className="type-display-md capitalize tracking-[0.07em]!">Let&apos;s talk about your project.</h1>
          <p className="type-body mt-2 max-w-xl text-gray">
            Looking for stainless steel furniture or metal fabrication solutions? Share your
            requirements with our team. We&apos;ll get back to you to discuss the next steps.
          </p>
        </Reveal>
      </Section>

      {/* Contact details */}
      <Section className="pb-16 lg:pb-20">
        <Reveal
          as="ul"
          variant="zoom"
          className="grid gap-8 border-t border-line pt-8 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6"
          childrenMode
          stagger={0.08}
        >
          <li className="flex flex-col gap-2">
            <h2 className={titleClass}>Office</h2>
            <a href={CONTACT.mapUrl} target="_blank" rel="noopener noreferrer" className={`${textClass} flex items-start gap-3 hover:text-primary`}>
              <MapPin aria-hidden size={16} className="mt-0.5 shrink-0 text-primary" />
              {CONTACT.address.line}
            </a>
          </li>
          <li className="flex flex-col gap-2">
            <h2 className={titleClass}>Phone</h2>
            <a href={TEL_HREF} className={`${textClass} flex items-start gap-3 hover:text-primary`}>
              <Phone aria-hidden size={16} className="mt-0.5 shrink-0 text-primary" />
              {CONTACT.phone.display}
            </a>
          </li>
          <li className="flex flex-col gap-2">
            <h2 className={titleClass}>Email</h2>
            <a href={MAILTO_HREF} className={`${textClass} flex items-start gap-3 hover:text-primary`}>
              <Mail aria-hidden size={16} className="mt-0.5 shrink-0 text-primary" />
              {CONTACT.email}
            </a>
          </li>
          <li className="flex flex-col gap-2">
            <h2 className={titleClass}>Hours</h2>
            <dl className={`${textClass} grid grid-cols-[auto_1fr] gap-x-4 gap-y-0.5`}>
              {WORKING_HOURS.map((row) => (
                <div key={row.days} className="contents">
                  <dt>{row.days}</dt>
                  <dd className="text-charcoal">{row.hours}</dd>
                </div>
              ))}
            </dl>
          </li>
        </Reveal>
      </Section>

      {/* Form */}
      <Section spacing="default" id="enquiry" className="scroll-mt-16 bg-surface">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-start lg:gap-16">
          <Reveal className="flex flex-col gap-4 lg:col-span-5" childrenMode stagger={0.08}>
            <Eyebrow>Quick support</Eyebrow>
            <h2 className="type-display-sm capitalize tracking-[0.07em]!">Send an enquiry</h2>
            <p className="type-body-sm mt-2 max-w-md text-gray">
              Share your requirements with our team and we&apos;ll get back to you to discuss the next
              steps. Include the product, quantities, sizes and site location if you have them.
            </p>
            <div className="type-body-sm mt-2 flex flex-col gap-2 text-gray">
              <a href={TEL_HREF} className="inline-flex items-center gap-3 hover:text-primary">
                <Phone aria-hidden size={16} className="shrink-0 text-primary" />
                {CONTACT.phone.display}
              </a>
              <a href={MAILTO_HREF} className="inline-flex items-center gap-3 hover:text-primary">
                <Mail aria-hidden size={16} className="shrink-0 text-primary" />
                {CONTACT.email}
              </a>
            </div>
          </Reveal>
          <Reveal className="border border-line bg-white p-6 sm:p-8 lg:col-span-7">
            <EnquiryForm products={products} />
          </Reveal>
        </div>
      </Section>

      {/* Map */}
      <div className="h-105 w-full bg-surface grayscale">
        <iframe
          title="Fasttrack Metallic location: Industrial Area 17, Sharjah"
          src="https://www.google.com/maps?q=Industrial+Area+17,+Sharjah,+UAE&output=embed"
          className="h-full w-full border-0"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        />
      </div>
    </>
  );
}
