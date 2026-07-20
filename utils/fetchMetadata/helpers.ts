import { urlForImage } from "@/sanity/lib/image"
import type { SeoFields, SeoImage } from "./types"

/** Gabung SEO halaman di atas SEO general — field kosong jatuh ke general. */
export function mergeSeo(
  general: SeoFields | undefined,
  page: SeoFields | undefined,
): SeoFields {
  return {
    seo_description: page?.seo_description || general?.seo_description,
    seo_keywords: page?.seo_keywords || general?.seo_keywords,
    seo_image: page?.seo_image || general?.seo_image,
  }
}

export function resolveSocialImage(image: SeoImage | undefined) {
  if (!image?.asset) return undefined

  return urlForImage(image).width(800).height(600).url()
}

/** "a, b, c" -> ["a", "b", "c"] */
export function parseKeywords(keywords: string | undefined) {
  if (!keywords) return undefined

  const parsed = keywords
    .split(",")
    .map((keyword) => keyword.trim())
    .filter(Boolean)

  return parsed.length > 0 ? parsed : undefined
}
