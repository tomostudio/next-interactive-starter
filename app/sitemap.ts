import type { MetadataRoute } from "next"
import { defineQuery } from "next-sanity"
import { sanityFetch } from "@/sanity/lib/fetch"
import { SITE_BASE_URL } from "@/utils/siteUrl"

export const revalidate = 3600

/** Fixed routes (singletons). Add new ones here. */
const STATIC_ROUTES = ["/"]

/**
 * Detail pages from Sanity: document `_type` → URL. Every published document
 * of these types with a `slug` gets a sitemap entry, e.g.
 *   post: (slug) => `/news/${slug}`,
 */
const ROUTES_BY_TYPE: Partial<Record<string, (slug: string) => string>> = {}

/** Typed by hand: the generated type is `never` until a schema with a slug exists. */
interface SitemapData {
  updatedAt: string | null
  docs: { _type: string; slug: string | null; _updatedAt: string }[]
}

const SITEMAP_QUERY = defineQuery(`{
  "updatedAt": *[_type in ["home", "generalSettings"]] | order(_updatedAt desc)[0]._updatedAt,
  "docs": *[_type in $types && defined(slug.current)] { _type, "slug": slug.current, _updatedAt }
}`)

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const data = await sanityFetch<SitemapData>({
    query: SITEMAP_QUERY,
    params: { types: Object.keys(ROUTES_BY_TYPE) },
    failSoft: true,
    stega: false,
  })
  const updatedAt = data?.updatedAt ? new Date(data.updatedAt) : new Date()
  return [
    ...STATIC_ROUTES.map((path) => ({
      url: `${SITE_BASE_URL}${path}`,
      lastModified: updatedAt,
    })),
    ...(data?.docs ?? []).flatMap((doc) => {
      const route = ROUTES_BY_TYPE[doc._type]
      return route && doc.slug
        ? [
            {
              url: `${SITE_BASE_URL}${route(doc.slug)}`,
              lastModified: new Date(doc._updatedAt),
            },
          ]
        : []
    }),
  ]
}
