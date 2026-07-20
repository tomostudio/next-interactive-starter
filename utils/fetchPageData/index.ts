import { client } from "@/sanity/lib/client"
import { BASE_QUERIES } from "./constants"
import { resolveQueryConfig } from "./helpers"
import type { QueriesMap } from "./types"

/**
 * Satu-satunya pintu ambil data CMS untuk halaman — dipanggil dari page.tsx.
 * BASE_QUERIES (settingAPI + footerAPI) selalu ikut; query khusus page
 * ditambahkan lewat argumen. Semua dijalankan paralel.
 */
export async function fetchPageData<T extends Record<string, unknown>>(
  additionalQueries: QueriesMap = {},
): Promise<T> {
  const queries: QueriesMap = { ...BASE_QUERIES, ...additionalQueries }
  const keys = Object.keys(queries)

  const results = await Promise.all(
    keys.map((key) => {
      const { query, params } = resolveQueryConfig(queries[key])
      return client.fetch(query, params)
    }),
  )

  return Object.fromEntries(keys.map((key, i) => [key, results[i]])) as T
}

export type { QueriesMap, QueryEntry } from "./types"
export { BASE_QUERIES }
