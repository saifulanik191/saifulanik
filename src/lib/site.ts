/**
 * Single source of truth for Saiful Anik's professional identity.
 *
 * Facts (role, employer, education, contact details, social profiles, skills)
 * are taken from `public/saiful-islam-resume.pdf`. Keep this file in sync when
 * the CV changes and do not add claims the CV does not support — metadata and
 * structured data are generated from these values.
 */

/** Canonical origin. Always https, no "www", no trailing slash. */
export const SITE_URL = "https://saifulanik.com";

/** Public professional name used across the site. */
export const SITE_NAME = "Saiful Anik";

export const siteConfig = {
  name: SITE_NAME,
  /** Legal name as it appears on the CV; helps search engines connect both names. */
  alternateName: "Saiful Islam",
  url: SITE_URL,

  jobTitle: "WordPress Website Designer & Developer",
  location: {
    city: "Dhaka",
    region: "Dhaka Division",
    country: "Bangladesh",
    countryCode: "BD",
  },

  email: "anik8187@gmail.com",
  phone: "+8801793085564",

  /** Default document title for the home page and any route without its own title. */
  title: "Saiful Anik | WordPress Website Designer & Developer in Dhaka",

  /** Keep meta descriptions between ~140 and 160 characters. */
  description:
    "Saiful Anik is a WordPress website designer and developer in Dhaka, Bangladesh, building responsive business and WooCommerce websites with Elementor Pro.",

  /** Default social share card (1200 × 630 PNG in /public/images). */
  ogImage: {
    url: "/images/og-image.jpg",
    width: 1200,
    height: 630,
    alt: "Saiful Anik — WordPress Website Designer & Developer in Dhaka, Bangladesh",
  },

  /**
   * Verified profiles only (from the CV). Add new ones here when they exist.
   * The four "#" entries are placeholders — replace them with the real
   * profile URLs (the footer Follow links read from here).
   */
  social: {
    linkedin: "https://www.linkedin.com/in/saifulanik/",
    github: "https://github.com/saifulanik191",
    facebook: "#",
    instagram: "#",
    twitter: "#",
    behance: "#",
  },

  /**
   * Focused keyword set for the home page (primary themes first).
   * Used for the meta keywords tag and as the canonical vocabulary for copy.
   * Keep it short — keyword stuffing is harmful, not helpful.
   */
  keywords: [
    "Saiful Anik",
    "WordPress Developer in Bangladesh",
    "WordPress Website Designer in Dhaka",
    "Elementor Pro Developer",
    "WooCommerce Website Developer",
    "WordPress Website Design",
    "WordPress Developer Dhaka",
  ],

  /** Skills and tools from the CV and the stack currently in use — used in Person structured data. */
  knowsAbout: [
    "WordPress website design",
    "WordPress development",
    "Elementor Pro",
    "WooCommerce",
    "PHP",
    "HTML5",
    "CSS3",
    "JavaScript (ES6)",
    "TypeScript",
    "Tailwind CSS",
    "React",
    "Next.js",
    "Node.js",
    "Express.js",
    "JWT",
    "MongoDB",
    "MySQL",
    "Responsive web design",
    "Figma to WordPress",
    "Git and GitHub",
    "Figma",
    "Canva",
    "WordPress speed optimization",
    "Core Web Vitals",
    "On-page SEO",
  ],

  /** Current role from the CV experience section. */
  worksFor: {
    name: "Devwings LLC",
    role: "WordPress Web Designer (project basis)",
    startDate: "2025-01",
  },

  /** Education from the CV. */
  alumniOf: "Green University of Bangladesh",
} as const;
