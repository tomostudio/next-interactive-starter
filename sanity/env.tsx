export const apiVersion =
  process.env.NEXT_PUBLIC_SANITY_API_VERSION || "2025-02-19"

export const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET || ""
export const projectId = (
  process.env.NEXT_PUBLIC_SANITY_PROJECT_ID || ""
).toLowerCase()

// Server-only. Never prefix with NEXT_PUBLIC_: it would be inlined into the
// client bundle and leak to every visitor.
export const token = process.env.SANITY_API_READ_TOKEN

// API CDN on; freshness comes from ISR `revalidate` + the /api/revalidate webhook.
export const useCdn = true
