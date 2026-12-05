import type { SeoData } from "@/types"

/** What a page's METADATA_QUERY should project. Both fields are optional. */
export interface PageSeoData {
  title?: string
  seo?: SeoData
}
