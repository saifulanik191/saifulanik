import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";

/**
 * Crawl rules for https://saifulanik.com.
 *
 * - Everything public is crawlable.
 * - Keep /_next/ (CSS, JS, images) crawlable so Google can render pages.
 * - When private or duplicate URLs are added later (e.g. /thank-you, preview
 *   links, filtered listings), list them under `disallow` — and add
 *   `noIndex: true` via createMetadata() so they stay out of the index.
 */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
    },
    sitemap: `${SITE_URL}/sitemap.xml`,
    host: SITE_URL,
  };
}
