/**
 * Central editable configuration for Octopus Science Academy.
 * Replace placeholder contact details, coordinates, and statistics once confirmed.
 */

export const siteConfig = {
  brandName: "Octopus Science Academy",
  shortName: "OSA",
  tagline: "EXCELLENCE • KNOWLEDGE • SUCCESS",
  locationCity: "Washim",
  locationState: "Maharashtra",
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL || "https://octopusscienceacademy.in",

  contact: {
    addressLine1: "Bank of Baroda, Mauli Nagar,",
    addressLine2: "Washim, Maharashtra – 444505",
    phoneDisplay: "+91 77092 04476",
    phoneHref: "tel:+917709204476",
    whatsappNumber: "917709204476", // E.164 digits without '+'
    whatsappPrefill:
      "Hello Octopus Science Academy, I would like to enquire about MHT-CET / JEE / NEET admissions.",
    email: "admissions@octopusscienceacademy.in",
    openingHours: [
      { days: "Monday – Saturday", time: "7:30 AM – 7:30 PM (Editable)" },
      { days: "Sunday", time: "Test Series & Doubt Clinics (Editable)" },
    ],
    // Washim, Maharashtra campus location for Google Maps embed
    mapQuery: "Bank of Baroda, Mauli Nagar, Washim, Maharashtra 444505",
    googleMapsLink:
      "https://maps.google.com/?q=Bank+of+Baroda,+Mauli+Nagar,+Washim,+Maharashtra+444505",
  },

  socials: [
    { label: "Instagram", href: "#contact", handle: "@octopusscienceacademy (Placeholder)" },
    { label: "YouTube", href: "#contact", handle: "Octopus Science Academy (Placeholder)" },
    { label: "Facebook", href: "#contact", handle: "Octopus Science Academy (Placeholder)" },
  ],

  navLinks: [
    { label: "Home", href: "#home" },
    { label: "About", href: "#about" },
    { label: "Courses", href: "#courses" },
    { label: "Results", href: "#results" },
    { label: "Faculty", href: "#faculty" },
    { label: "Facilities", href: "#facilities" },
    { label: "Contact", href: "#contact" },
  ],
};

export function getWhatsAppUrl(customMessage?: string) {
  const text = encodeURIComponent(customMessage || siteConfig.contact.whatsappPrefill);
  return `https://wa.me/${siteConfig.contact.whatsappNumber}?text=${text}`;
}
