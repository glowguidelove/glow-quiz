import { stringifyJsonLd, type JsonLd } from "@/lib/schema";

/** Renders one or more JSON-LD objects as a single script tag. */
export default function JsonLd({
  data,
}: {
  data: JsonLd | Array<JsonLd | null | undefined>;
}) {
  const nodes = Array.isArray(data) ? data : [data];
  const json = stringifyJsonLd(nodes);
  if (json === "[]") return null;

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: json }}
    />
  );
}
