/**
 * Renders one JSON-LD block. `<` is escaped so content strings can never
 * close the script tag (see the Next.js JSON-LD guide).
 */
export default function JsonLd({ data }: { data: object }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(data).replace(/</g, "\\u003c"),
      }}
    />
  );
}
