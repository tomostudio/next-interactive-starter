export const SITE_BASE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000"
).replace(/\/$/, "")

export const NO_CRAWL = process.env.NEXT_PUBLIC_PREVIEW_NO_CRAWL === "true"
