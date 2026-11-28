/**
 * Renders schema.org structured data as a JSON-LD <script>. A server
 * component, so the markup ships in the static HTML of every route.
 * `<` is escaped so no string in the payload can close the script tag.
 */
export default function JsonLd({ data }: { data: Record<string, unknown> }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        // "\\u003c" is the six-character JSON escape; "\\u003c" alone is a literal "<"
        __html: JSON.stringify(data).replace(/</g, "\\u003c"),
      }}
    />
  );
}
