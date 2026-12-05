import type { MetadataRoute } from "next"
import { sanityFetch } from "@/sanity/lib/fetch"
import type { METADATA_SETTINGS_QUERY_RESULT } from "@/sanity.types"
import {
  DEFAULT_TITLE,
  METADATA_SETTINGS_QUERY,
} from "@/utils/fetchMetadata/constants"

export const revalidate = 3600

/** Web app manifest named after General Settings → Website Title. */
export default async function manifest(): Promise<MetadataRoute.Manifest> {
  const settings = await sanityFetch<METADATA_SETTINGS_QUERY_RESULT>({
    query: METADATA_SETTINGS_QUERY,
    failSoft: true,
    stega: false,
  })
  const name = settings?.webTitle || DEFAULT_TITLE
  return {
    name,
    short_name: name,
    start_url: "/",
    display: "standalone",
    background_color: "#ffffff",
    theme_color: "#ffffff",
    icons: [
      { src: "/android-icon-192x192.png", sizes: "192x192", type: "image/png" },
      { src: "/apple-icon-180x180.png", sizes: "180x180", type: "image/png" },
    ],
  }
}
