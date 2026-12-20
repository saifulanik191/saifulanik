/**
 * Renders JSON-LD structured data as a native <script> tag.
 * Server Component only — safe to render from layouts and pages.
 *
 * `<` is escaped to `\u003c` so strings can never close the tag early
 * (see node_modules/next/dist/docs/app/guides/json-ld.md).
 */
export default function JsonLd({ data }: { data: unknown }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(data).replace(/</g, "\\u003c"),
      }}
    />
  );
}
