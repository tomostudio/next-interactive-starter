import type { MetadataRoute } from "next"
import { NO_CRAWL, SITE_BASE_URL } from "@/utils/siteUrl"

export default function robots(): MetadataRoute.Robots {
  return {
    rules: NO_CRAWL
      ? { userAgent: "*", disallow: "/" }
      : { userAgent: "*", allow: "/", disallow: "/admin" },
    sitemap: `${SITE_BASE_URL}/sitemap.xml`,
  }
}
