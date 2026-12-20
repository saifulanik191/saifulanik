import type { Metadata } from "next";
import { SITE_NAME, SITE_URL, siteConfig } from "@/lib/site";

export type OgImage = {
  url: string;
  width: number;
  height: number;
  alt: string;
};

export type PageMetadataOptions = {
  /**
   * Document title.
   * - `string`: a short page title; the root layout template appends "| Saiful Anik".
   * - `{ absolute }`: a complete title that ignores the template.
   * - omitted: the root layout's default title is used (home page).
   */
  title?: string | { absolute: string };
  /** Meta description for this page (~140–160 characters). */
  description: string;
  /** Canonical path for this page. Must start with "/" and contain no query/hash. */
  path: string;
  /** Page-specific keywords. Omit to inherit the site-level keyword set. */
  keywords?: readonly string[];
  /** Social share image. Defaults to the site-wide 1200 × 630 card. */
  image?: OgImage;
  /** Set true for pages that must stay out of search results (e.g. thank-you pages). */
  noIndex?: boolean;
};

export const defaultOgImage: OgImage = { ...siteConfig.ogImage };

/** Builds an absolute URL on the canonical origin from a root-relative path. */
export function absoluteUrl(path = "/"): string {
  return new URL(path, SITE_URL).toString();
}

const indexableRobots = {
  index: true,
  follow: true,
  googleBot: {
    index: true,
    follow: true,
    "max-image-preview": "large",
    "max-snippet": -1,
    "max-video-preview": -1,
  },
} as const;

/**
 * Root metadata shared by every route.
 *
 * Note: `alternates.canonical` is intentionally NOT set here. Metadata is
 * inherited from parent segments, so a canonical in the root layout would leak
 * onto every child page. Canonical URLs are set per page through
 * `createMetadata()`.
 */
export const rootMetadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: siteConfig.title,
    template: `%s | ${SITE_NAME}`,
  },
  description: siteConfig.description,
  applicationName: SITE_NAME,
  authors: [{ name: SITE_NAME, url: SITE_URL }],
  creator: SITE_NAME,
  publisher: SITE_NAME,
  category: "Web Development",
  keywords: [...siteConfig.keywords],
  referrer: "origin-when-cross-origin",
  formatDetection: { telephone: false, address: false, email: false },
  robots: indexableRobots,
  openGraph: {
    type: "website",
    url: "/",
    siteName: SITE_NAME,
    title: siteConfig.title,
    description: siteConfig.description,
    locale: "en_US",
    images: [defaultOgImage],
  },
  twitter: {
    card: "summary_large_image",
    title: siteConfig.title,
    description: siteConfig.description,
    images: [defaultOgImage],
  },
};

/**
 * Creates complete, self-consistent metadata for a single page: canonical URL,
 * Open Graph, Twitter card and robots directives.
 *
 * Every page should export `metadata = createMetadata({ ... })` (or call
 * `generateMetadata` returning it) so canonical, OG and Twitter tags never
 * drift apart.
 */
export function createMetadata({
  title,
  description,
  path,
  keywords,
  image = defaultOgImage,
  noIndex = false,
}: PageMetadataOptions): Metadata {
  // Open Graph and Twitter titles do not go through the layout title template,
  // so the site name is appended here explicitly.
  const socialTitle =
    typeof title === "string"
      ? `${title} | ${SITE_NAME}`
      : (title?.absolute ?? siteConfig.title);

  return {
    ...(title !== undefined && { title }),
    description,
    ...(keywords && { keywords: [...keywords] }),
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      url: path,
      siteName: SITE_NAME,
      title: socialTitle,
      description,
      locale: "en_US",
      images: [image],
    },
    twitter: {
      card: "summary_large_image",
      title: socialTitle,
      description,
      images: [image],
    },
    robots: noIndex
      ? { index: false, follow: false }
      : indexableRobots,
  };
}
