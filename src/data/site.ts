// Brand + contact details, from the old site (fasttrackmi.com).
// The old site spelled the name three ways; this is the one used everywhere.

export const SITE_NAME = "Fasttrack Metallic Ind. L.L.C";
export const SITE_SHORT_NAME = "Fasttrack";
export const SITE_TAGLINE = "Stainless. Strong. Stylish.";

export const SITE_DESCRIPTION =
  "Fasttrack Metallic Ind. L.L.C, Sharjah: precision sheet metal and stainless steel fabrication for food, hospitality, healthcare, retail and construction, built to ISO standards.";

export const CONTACT = {
  phone: { tel: "+97165351536", display: "+971 6 535 1536" },
  email: "info@fasttrackmi.com",
  address: {
    poBox: "P.O. Box 96648",
    area: "Industrial Area 17",
    city: "Sharjah",
    country: "United Arab Emirates",
    countryCode: "AE",
    /** One-line form for footers and cards. */
    line: "P.O. Box 96648, Industrial Area 17, Sharjah, UAE",
  },
  mapUrl: "https://www.google.com/maps/search/?api=1&query=Industrial+Area+17+Sharjah+UAE",
} as const;

export const WORKING_HOURS = [
  { days: "Monday – Friday", hours: "8:00 AM – 6:00 PM" },
  { days: "Saturday", hours: "8:00 AM – 2:00 PM" },
  { days: "Sunday", hours: "Closed" },
] as const;
