import { SITE_BASE_URL } from "@/utils/siteUrl"
import type { BreadcrumbItem, JsonLdNode } from "./types"

export type { BreadcrumbItem, JsonLdNode } from "./types"

const abs = (path: string) =>
  /^https?:\/\//.test(path) ? path : `${SITE_BASE_URL}${path}`

/**
 * Structured data builders (https://schema.org) for <JsonLd />. Keep values
 * stega-clean (fetch with `stega: false` or wrap strings in stegaClean).
 */
export const organization = (o: {
  name: string
  logo?: string
  sameAs?: string[]
}): JsonLdNode => ({
  "@type": "Organization",
  name: o.name,
  url: SITE_BASE_URL,
  ...(o.logo && { logo: abs(o.logo) }),
  ...(o.sameAs?.length && { sameAs: o.sameAs }),
})

export const website = (o: { name: string }): JsonLdNode => ({
  "@type": "WebSite",
  name: o.name,
  url: SITE_BASE_URL,
})

/** Breadcrumb trail for a page, e.g. Home › News › Article title. */
export const breadcrumb = (items: BreadcrumbItem[]): JsonLdNode => ({
  "@type": "BreadcrumbList",
  itemListElement: items.map((item, i) => ({
    "@type": "ListItem",
    position: i + 1,
    name: item.name,
    item: abs(item.path),
  })),
})

export const article = (o: {
  title: string
  path: string
  description?: string
  image?: string
  datePublished?: string
  dateModified?: string
  author?: string
}): JsonLdNode => ({
  "@type": "Article",
  headline: o.title,
  url: abs(o.path),
  ...(o.description && { description: o.description }),
  ...(o.image && { image: o.image }),
  ...(o.datePublished && { datePublished: o.datePublished }),
  ...(o.dateModified && { dateModified: o.dateModified }),
  ...(o.author && { author: { "@type": "Person", name: o.author } }),
})

export const product = (o: {
  name: string
  path: string
  description?: string
  image?: string
  brand?: string
  sku?: string
}): JsonLdNode => ({
  "@type": "Product",
  name: o.name,
  url: abs(o.path),
  ...(o.description && { description: o.description }),
  ...(o.image && { image: o.image }),
  ...(o.brand && { brand: { "@type": "Brand", name: o.brand } }),
  ...(o.sku && { sku: o.sku }),
})
