/**
 * Where each Sanity document lives on the site — the one map shared by the
 * Studio link field (which documents an internal link may point to), `linkHref`
 * (link → URL) and `app/sitemap.ts`. Add every new page here.
 */

/** Singleton pages: document `_type` → fixed path. */
export const PAGE_ROUTES: Record<string, string> = {
  home: "/",
}

/**
 * Detail pages: document `_type` → URL from its slug, e.g.
 *   post: (slug) => `/news/${slug}`,
 */
export const ROUTES_BY_TYPE: Partial<Record<string, (slug: string) => string>> =
  {}

/** Document types an internal link can point to. */
export const LINKABLE_TYPES = [
  ...Object.keys(PAGE_ROUTES),
  ...Object.keys(ROUTES_BY_TYPE),
]

/** URL of a document, or null when its type has no page (or it has no slug). */
export const hrefForDocument = (type?: string | null, slug?: string | null) => {
  if (!type) return null
  if (PAGE_ROUTES[type]) return PAGE_ROUTES[type]
  const route = ROUTES_BY_TYPE[type]
  return route && slug ? route(slug) : null
}
