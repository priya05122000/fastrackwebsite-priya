import CommonBanner from "@/src/components/common/CommonBanner";
import Section from "@/src/components/common/Section";
import { CONTACT, SITE_NAME } from "@/src/data/site";
import { pageMetadata } from "@/src/lib/seo";

export const metadata = pageMetadata({
  title: "Terms & Conditions",
  description: `The terms that apply when you use the ${SITE_NAME} website.`,
  path: "/terms-and-conditions",
});

// Template wording: have the client (and ideally a legal adviser) review it before launch.
export default function TermsPage() {
  return (
    <>
      <CommonBanner title="Terms & Conditions" breadcrumbs={[{ label: "Terms & Conditions" }]} />
      <Section width="narrow" spacing="default">
        <div className="legal-content mx-auto max-w-3xl">
          <p>Last updated: December 2026</p>
          <p>
            These terms apply to your use of this website, operated by {SITE_NAME}. By using the website you
            agree to them.
          </p>
          <h2>Website content</h2>
          <p>
            The content on this website is for general information about our products and services. Product
            images, descriptions and specifications are illustrative and may change without notice. Final
            specifications, prices and lead times are confirmed in a written quotation.
          </p>
          <h2>Quotations and orders</h2>
          <p>
            Enquiries sent through this website do not form a contract. Orders are governed by the quotation and
            terms we agree with you in writing.
          </p>
          <h2>Intellectual property</h2>
          <p>
            Text, images, logos and designs on this website belong to {SITE_NAME} or are used with permission.
            You may not copy or reuse them without our written consent.
          </p>
          <h2>Third-party brands</h2>
          <p>Client names and logos are shown for reference and remain the property of their respective owners.</p>
          <h2>Liability</h2>
          <p>
            We take care to keep this website accurate and available, but we do not guarantee that it is free of
            errors or interruptions, and we are not liable for losses arising from its use.
          </p>
          <h2>Governing law</h2>
          <p>These terms are governed by the laws of the Emirate of Sharjah and the federal laws of the UAE.</p>
          <h2>Contact</h2>
          <p>
            Questions about these terms? Email <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a> or call{" "}
            {CONTACT.phone.display}.
          </p>
        </div>
      </Section>
    </>
  );
}
