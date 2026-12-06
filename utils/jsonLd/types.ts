/** A schema.org node (https://schema.org) as plain JSON. */
export type JsonLdNode = { "@type": string; [key: string]: unknown }

export interface BreadcrumbItem {
  name: string
  /** Path from the site root, e.g. "/news". */
  path: string
}
