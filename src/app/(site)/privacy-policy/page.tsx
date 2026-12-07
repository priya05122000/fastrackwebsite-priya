import CommonBanner from "@/src/components/common/CommonBanner";
import Section from "@/src/components/common/Section";
import { CONTACT, SITE_NAME } from "@/src/data/site";
import { pageMetadata } from "@/src/lib/seo";

export const metadata = pageMetadata({
  title: "Privacy Policy",
  description: `How ${SITE_NAME} collects, uses and protects the personal information you share with us.`,
  path: "/privacy-policy",
});

// Template wording: have the client (and ideally a legal adviser) review it before launch.
export default function PrivacyPolicyPage() {
  return (
    <>
      <CommonBanner title="Privacy Policy" breadcrumbs={[{ label: "Privacy Policy" }]} />
      <Section width="narrow" spacing="default">
        <div className="legal-content mx-auto max-w-3xl">
          <p>Last updated: December 2026</p>
          <p>
            {SITE_NAME} (&quot;Fasttrack&quot;, &quot;we&quot;, &quot;us&quot;) respects your privacy. This policy explains
            what personal information we collect through this website and how we use it.
          </p>
          <h2>Information we collect</h2>
          <ul>
            <li><strong>Information you give us</strong>, such as your name, company, email address, phone number and project details when you send an enquiry or contact us.</li>
            <li><strong>Technical information</strong>, such as your browser type, device and pages visited, collected through standard server logs and cookies.</li>
          </ul>
          <h2>How we use it</h2>
          <ul>
            <li>To respond to your enquiries and prepare quotations.</li>
            <li>To provide, deliver and support our products and services.</li>
            <li>To improve our website and understand how it is used.</li>
            <li>To meet our legal and regulatory obligations.</li>
          </ul>
          <h2>Sharing your information</h2>
          <p>
            We do not sell your personal information. We only share it with service providers who help us run our
            business (for example email and hosting providers), or where the law requires it.
          </p>
          <h2>How long we keep it</h2>
          <p>We keep personal information only for as long as needed for the purposes above, or as required by law.</p>
          <h2>Your choices</h2>
          <p>
            You can ask us to access, correct or delete the personal information we hold about you, or stop
            contacting you, by emailing <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>.
          </p>
          <h2>Contact</h2>
          <p>
            {SITE_NAME}, {CONTACT.address.line}. Phone {CONTACT.phone.display}, email{" "}
            <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>.
          </p>
        </div>
      </Section>
    </>
  );
}
