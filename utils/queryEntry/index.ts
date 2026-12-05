import type { QueryConfig, QueryEntry } from "./types"

export type * from "./types"

export const resolveQueryConfig = (entry: QueryEntry): QueryConfig =>
  typeof entry === "string"
    ? { query: entry, params: {}, failSoft: false }
    : { params: {}, failSoft: false, ...entry }
