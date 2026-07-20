export const apiVersion =
  process.env.NEXT_PUBLIC_SANITY_API_VERSION || "2023-11-06"

export const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET

/** Sanity memperlakukan projectId case-sensitive; selalu lowercase. */
export const projectId =
  process.env.NEXT_PUBLIC_SANITY_PROJECT_ID?.toLowerCase()

/**
 * Server-only. JANGAN diberi prefix NEXT_PUBLIC_ — kalau di-publish, token ini
 * ter-inline ke client bundle dan bocor ke semua pengunjung.
 * Studio /admin tidak membutuhkannya (auth lewat cookie session).
 */
export const token = process.env.SANITY_API_READ_TOKEN

/** CDN edge; kesegaran dijaga ISR revalidate + webhook /api/revalidate. */
export const useCdn = true
