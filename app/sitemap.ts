import type { MetadataRoute } from "next"
import { SITE_BASE_URL } from "@/utils/siteUrl"

/** Tambahkan route baru (dan halaman dinamis dari Sanity) di sini. */
const ROUTES = ["/"]

export default function sitemap(): MetadataRoute.Sitemap {
  return ROUTES.map((path) => ({
    url: `${SITE_BASE_URL}${path}`,
    lastModified: new Date(),
  }))
}
