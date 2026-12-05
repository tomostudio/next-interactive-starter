import type { MetadataRoute } from "next"
import { SITE_BASE_URL } from "@/utils/siteUrl"

/** Add new routes (and dynamic pages from Sanity) here. */
const ROUTES = ["/"]

export default function sitemap(): MetadataRoute.Sitemap {
  return ROUTES.map((path) => ({
    url: `${SITE_BASE_URL}${path}`,
    lastModified: new Date(),
  }))
}
