import { SITE_NAME, SITE_URL, siteConfig } from "@/lib/site";
import { absoluteUrl } from "@/lib/seo/metadata";

/**
 * JSON-LD structured data (schema.org).
 *
 * Only facts that appear on the CV (and are visible on the site) are included.
 * There are deliberately no ratings, reviews, prices or service claims here.
 *
 * - `siteGraph`        → Person + WebSite, rendered once in the root layout.
 * - `profilePageGraph` → ProfilePage for the home page, referencing both.
 */

const PERSON_ID = `${SITE_URL}/#person`;
const WEBSITE_ID = `${SITE_URL}/#website`;
const PROFILE_PAGE_ID = `${SITE_URL}/#webpage`;

export const personId = PERSON_ID;
export const websiteId = WEBSITE_ID;

export const personSchema = {
  "@type": "Person",
  "@id": PERSON_ID,
  name: siteConfig.name,
  alternateName: siteConfig.alternateName,
  url: SITE_URL,
  image: absoluteUrl("/images/saiful-hero-banner.jpg"),
  jobTitle: siteConfig.jobTitle,
  description: siteConfig.description,
  email: siteConfig.email,
  telephone: siteConfig.phone,
  address: {
    "@type": "PostalAddress",
    addressLocality: siteConfig.location.city,
    addressRegion: siteConfig.location.region,
    addressCountry: siteConfig.location.countryCode,
  },
  worksFor: {
    "@type": "Organization",
    name: siteConfig.worksFor.name,
  },
  alumniOf: {
    "@type": "CollegeOrUniversity",
    name: siteConfig.alumniOf,
  },
  knowsAbout: [...siteConfig.knowsAbout],
  sameAs: [siteConfig.social.linkedin, siteConfig.social.github],
} as const;

export const websiteSchema = {
  "@type": "WebSite",
  "@id": WEBSITE_ID,
  url: SITE_URL,
  name: SITE_NAME,
  alternateName: "saifulanik.com",
  description: siteConfig.description,
  inLanguage: "en",
  publisher: { "@id": PERSON_ID },
} as const;

export const profilePageSchema = {
  "@type": "ProfilePage",
  "@id": PROFILE_PAGE_ID,
  url: SITE_URL,
  name: siteConfig.title,
  description: siteConfig.description,
  inLanguage: "en",
  isPartOf: { "@id": WEBSITE_ID },
  about: { "@id": PERSON_ID },
  mainEntity: { "@id": PERSON_ID },
} as const;

/** Site-wide graph rendered in `src/app/layout.tsx`. */
export const siteGraph = {
  "@context": "https://schema.org",
  "@graph": [personSchema, websiteSchema],
} as const;

/** Home page graph rendered in `src/app/page.tsx`. */
export const profilePageGraph = {
  "@context": "https://schema.org",
  "@graph": [profilePageSchema],
} as const;
