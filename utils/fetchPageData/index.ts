import { sanityFetch } from "@/sanity/lib/fetch"
import type { FooterData, SettingData } from "@/types"
import { type QueriesMap, resolveQueryConfig } from "@/utils/queryEntry"
import { BASE_QUERIES } from "./constants"

export interface BasePageData {
  settingAPI: SettingData | null
  footerAPI: FooterData | null
}

/**
 * The only way a page reads CMS data. Runs BASE_QUERIES plus the page's own
 * queries in parallel and returns the results keyed like the input.
 */
export default async function fetchPageData<
  T extends Record<string, unknown> = Record<string, never>,
>(additionalQueries: QueriesMap = {}): Promise<BasePageData & T> {
  const queries: QueriesMap = { ...BASE_QUERIES, ...additionalQueries }

  const entries = await Promise.all(
    Object.entries(queries).map(
      async ([key, entry]) =>
        [key, await sanityFetch(resolveQueryConfig(entry))] as const,
    ),
  )

  return Object.fromEntries(entries) as BasePageData & T
}
