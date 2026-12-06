import type { JsonLdNode } from "@/utils/jsonLd"

/**
 * Renders schema.org structured data. One node, or several as an @graph,
 * e.g. <JsonLd data={[breadcrumb(...), article(...)]} /> in a page's index.
 * `<` is escaped so CMS text can't close the script tag.
 */
const JsonLd = ({ data }: { data: JsonLdNode | JsonLdNode[] }) => {
  const json = Array.isArray(data)
    ? { "@context": "https://schema.org", "@graph": data }
    : { "@context": "https://schema.org", ...data }
  return (
    <script
      type="application/ld+json"
      // biome-ignore lint/security/noDangerouslySetInnerHtml: JSON-LD, `<` escaped below
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(json).replace(/</g, "\\u003c"),
      }}
    />
  )
}

export default JsonLd
