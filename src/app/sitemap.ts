import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";

/**
 * Canonical, indexable pages only.
 *
 * - Use clean route URLs — never hash fragments such as "/#work" or "/#contact".
 * - Add an entry here whenever a new real route is created (e.g. /work/[slug]).
 * - A fixed `lastModified` string (instead of `new Date()`) keeps the sitemap
 *   prerendered at build time with cacheComponents enabled. Bump the date,
 *   or move to a per-route date, when page content changes.
 */
const LAST_MODIFIED = "2026-12-20";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      // Matches the canonical URL Next.js emits for "/" (no trailing slash).
      url: SITE_URL,
      lastModified: LAST_MODIFIED,
      changeFrequency: "monthly",
      priority: 1,
    },
    {
      url: `${SITE_URL}/portfolio`,
      lastModified: LAST_MODIFIED,
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${SITE_URL}/about`,
      lastModified: LAST_MODIFIED,
      changeFrequency: "monthly",
      priority: 0.8,
    },
  ];
}
