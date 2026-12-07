import { CONTACT, SITE_DESCRIPTION, SITE_NAME } from "@/src/data/site";
import { SITE_URL } from "@/src/lib/site-links";
import { SOCIAL_LINKS } from "@/src/lib/social-links";

/** Organization / LocalBusiness structured data, rendered once in the site layout. */
export default function JsonLd() {
  const data = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "@id": `${SITE_URL}/#organization`,
    name: SITE_NAME,
    description: SITE_DESCRIPTION,
    url: SITE_URL,
    logo: `${SITE_URL}/logo/fasttrack-logo-white.png`,
    image: `${SITE_URL}/home/hero-fabrication.webp`,
    telephone: CONTACT.phone.tel,
    email: CONTACT.email,
    address: {
      "@type": "PostalAddress",
      postOfficeBoxNumber: "96648",
      streetAddress: CONTACT.address.area,
      addressLocality: CONTACT.address.city,
      addressCountry: CONTACT.address.countryCode,
    },
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
        opens: "08:00",
        closes: "18:00",
      },
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: "Saturday",
        opens: "08:00",
        closes: "14:00",
      },
    ],
    sameAs: SOCIAL_LINKS.map((s) => s.href),
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}
