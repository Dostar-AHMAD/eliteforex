import { brand } from "./content";

export const SITE_URL = "https://www.eliteforexinstitute.com";

/** Search title and description for every page. `hidden` pages are left out of the sitemap. */
export const pageMeta: Record<string, { title: string; description: string; hidden?: boolean }> = {
  "/": {
    title: `Forex Trading Course in Lahore | ${brand.name}`,
    description: "Learn forex trading in Gulberg, Lahore or online with Muhammad Asad. Group and one-to-one classes with risk management. Book a demo class.",
  },
  "/about": {
    title: `About Us & Muhammad Asad | ${brand.name}`,
    description: "Meet Muhammad Asad, trading mentor and market analyst in Lahore, and see how Elite Forex Institute teaches forex trading.",
  },
  "/services": {
    title: `Forex Training & Mentorship in Lahore | ${brand.name}`,
    description: "Price action, supply and demand, smart money concepts, risk management and trading psychology, taught in Lahore and online.",
  },
  "/courses": {
    title: `Forex Course Fees & Timings in Lahore | ${brand.name}`,
    description: "Compare forex courses in Lahore: group classes from PKR 30,000, a 40-day Elite Group and one-to-one sessions. See timings and book a demo.",
  },
  // Remove `hidden` once every review on this page is confirmed as a real student's.
  "/testimonials": {
    title: `Testimonials | ${brand.name}`,
    description: "Student testimonials for Elite Forex Institute, Lahore. Individual results vary.",
    hidden: true,
  },
  "/faq": {
    title: `Forex Course FAQs | ${brand.name}`,
    description: "Answers about forex classes in Lahore: experience needed, demo classes, refunds, trading platforms and risk.",
  },
  "/contact": {
    title: `Forex Institute in Gulberg, Lahore | ${brand.name}`,
    description: "Visit Elite Forex Institute at Askari Corporate Tower, Gulberg III, Lahore, or message us on WhatsApp at 0334 4446154.",
  },
  "/disclaimer": {
    title: `Risk Disclaimer | ${brand.name}`,
    description: "Forex trading carries substantial risk. Read the risk disclaimer for Elite Forex Institute, Lahore.",
  },
  "/terms": {
    title: `Terms & Conditions | ${brand.name}`,
    description: "Terms, conditions and refund policy for courses at Elite Forex Institute, Lahore.",
  },
  "/privacy": {
    title: `Privacy Policy | ${brand.name}`,
    description: "How Elite Forex Institute, Lahore handles your personal information.",
  },
};

export const notFoundMeta = { title: `Page not found | ${brand.name}`, description: "This page does not exist." };

/** Business details for Google, added to the home page. */
export const businessSchema = {
  "@context": "https://schema.org",
  "@type": ["EducationalOrganization", "LocalBusiness"],
  "@id": `${SITE_URL}/#organization`,
  name: brand.name,
  url: `${SITE_URL}/`,
  logo: `${SITE_URL}/logo.png`,
  image: `${SITE_URL}/logo.png`,
  telephone: brand.whatsapp,
  email: brand.email,
  address: {
    "@type": "PostalAddress",
    streetAddress: "8th Floor, Askari Corporate Tower, Liberty Roundabout, Main Boulevard, Block D1, Gulberg III",
    addressLocality: "Lahore",
    addressRegion: "Punjab",
    postalCode: "54660",
    addressCountry: "PK",
  },
  sameAs: [brand.youtube, brand.instagram, brand.linkedin].map((url) => url.split("?")[0]),
};
