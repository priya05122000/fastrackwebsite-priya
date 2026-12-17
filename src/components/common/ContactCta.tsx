import { Mail, Phone } from "lucide-react";
import Section from "./Section";
import SectionDecor from "@/src/components/common/SectionDecor";
import Eyebrow from "./Eyebrow";
import Reveal from "./Reveal";
import EnquiryForm from "./EnquiryForm";
import { CONTACT } from "@/src/data/site";
import { MAILTO_HREF, TEL_HREF } from "@/src/lib/site-links";
import { getProducts } from "@/src/service/products";

interface ContactCtaProps {
  title?: string;
  text?: string;
}

/** Enquiry band above the footer: intro on the left, the enquiry form on the right. */
export default async function ContactCta({
  title = "Have a project? Send a brief!",
  text = "Unlock your project's potential. Connect with our expert team today and turn your ideas into precision-engineered reality.",
}: ContactCtaProps) {
  const products = (await getProducts()).data;

  return (
    <Section spacing="default" className="bg-surface">
      <SectionDecor side="left" left="stack" flush bottom large />
      <div className="mx-auto flex max-w-5xl flex-col gap-12 lg:gap-16">
        <Reveal className="flex max-w-xl flex-col gap-4" childrenMode stagger={0.08}>
          <Eyebrow>Quick support</Eyebrow>
          <h2 className="type-display-sm capitalize tracking-[0.07em]!">{title}</h2>
          {text && <p className="type-body-sm mt-2 max-w-md text-gray">{text}</p>}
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

        <Reveal className="lg:ml-[35%]">
          <EnquiryForm products={products} idPrefix="cta" />
        </Reveal>
      </div>
    </Section>
  );
}
