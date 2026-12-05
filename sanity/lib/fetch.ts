import { draftMode } from "next/headers"
import { token } from "@/sanity/env"
import { client } from "@/sanity/lib/client"
import type { QueryConfig } from "@/utils/queryEntry"

/**
 * Cache tags for a GROQ query, used by /api/revalidate to refresh only what a
 * publish touched:
 *   - "sanity"              every query (fallback: refresh everything)
 *   - "sanity:type:<type>"  each `_type == "x"` / `_type in [...]` it filters on
 *   - "sanity:refs"         queries that follow references (`->` other than
 *                           `asset->`, `references()`)
 *                           or filter on no type — refreshed on every publish,
 *                           since a referenced document can be of any type.
 */
export function queryTags(query: string): string[] {
  const types = new Set<string>()
  for (const m of query.matchAll(/_type\s*==\s*["']([\w.-]+)["']/g))
    types.add(m[1])
  for (const m of query.matchAll(/_type\s+in\s+\[([^\]]*)\]/g)) {
    for (const t of m[1].matchAll(/["']([\w.-]+)["']/g)) types.add(t[1])
  }
  const tags = ["sanity", ...[...types].map((t) => `sanity:type:${t}`)]
  // `asset->` (image/file metadata) doesn't count: replacing an image edits the
  // document that uses it, which already refreshes through its `_type` tag.
  const followsRefs = /->|references\(/.test(query.replace(/asset\s*->/g, ""))
  if (!types.size || followsRefs) tags.push("sanity:refs")
  return tags
}

/** Draft mode is a request-time cookie; outside a request (build, generateStaticParams) it is simply off. */
async function isDraftMode(): Promise<boolean> {
  try {
    return (await draftMode()).isEnabled
  } catch {
    return false
  }
}

/**
 * Single wrapper around client.fetch. A failing query throws by default so a
 * broken page never gets cached as empty; `failSoft` opts into `null` for data
 * the page can live without (e.g. an optional SEO document).
 *
 * - Visitors: published content, cached with tags (see `queryTags`).
 * - Draft mode (Presentation tool in /admin): drafts, uncached, and — unless
 *   `stega: false` — invisible edit markers for click-to-edit. Strings used in
 *   logic (class names, URLs, comparisons) must go through `stegaClean`.
 */
export const sanityFetch = async <T = unknown>({
  query,
  params = {},
  failSoft = false,
  stega = true,
}: QueryConfig): Promise<T | null> => {
  try {
    if (await isDraftMode()) {
      return await client
        .withConfig({
          token,
          useCdn: false,
          perspective: "drafts",
          stega: { enabled: stega, studioUrl: "/admin" },
        })
        .fetch<T>(query, params, { cache: "no-store" })
    }
    return await client.fetch<T>(query, params, {
      next: { tags: queryTags(query) },
    })
  } catch (error) {
    if (failSoft) return null
    throw error
  }
}
