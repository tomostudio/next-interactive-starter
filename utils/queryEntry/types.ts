/** GROQ accepts any JSON value as a param, not only strings. */
export type QueryParams = Record<string, unknown>

export interface QueryConfig {
  query: string
  params?: QueryParams
  /** Resolve to `null` instead of throwing when the fetch fails. */
  failSoft?: boolean
  /**
   * Visual-editing markers in draft mode (default true). Turn off for values
   * that never render as visible text, e.g. metadata.
   */
  stega?: boolean
}

export type QueryEntry = string | QueryConfig

/** `fetchMetadata` may be called for a page that has no SEO document. */
export type OptionalQueryEntry = QueryEntry | null | undefined

export type QueriesMap = Record<string, QueryEntry>
