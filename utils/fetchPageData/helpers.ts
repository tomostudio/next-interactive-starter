import type { QueryEntry, ResolvedQuery } from "./types"

/** Normalisasi entry query — string polos maupun objek { query, params }. */
export function resolveQueryConfig(entry: QueryEntry): ResolvedQuery {
  if (typeof entry === "string") {
    return { query: entry, params: {} }
  }

  return { query: entry.query, params: entry.params ?? {} }
}
