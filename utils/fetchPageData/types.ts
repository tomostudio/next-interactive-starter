import type { QueryParams } from "next-sanity"

/** Entry boleh berupa string GROQ polos, atau objek dengan params. */
export type QueryEntry = string | { query: string; params?: QueryParams }

/** Peta key hasil -> query yang mengisinya. */
export type QueriesMap = Record<string, QueryEntry>

export type ResolvedQuery = {
  query: string
  params: QueryParams
}
