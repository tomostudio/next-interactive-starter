import type { Metadata } from "next"
import { client } from "@/sanity/lib/client"
import { GENERAL_SETTINGS_QUERY } from "./constants"
import { mergeSeo, parseKeywords, resolveSocialImage } from "./helpers"
import type {
  FetchMetadataOptions,
  GeneralSettings,
  PageSeoDocument,
} from "./types"

/**
 * Dipanggil dari generateMetadata() di page.tsx. Mengambil generalSettings dan
 * dokumen SEO halaman secara paralel, lalu merakit metadata.
 *
 * Dokumen SEO yang kosong TIDAK boleh membuat halaman gagal — metadata jatuh ke
 * general settings + fallbackTitle yang dioper.
 */
export async function fetchMetadata(
  query: string | null,
  fallbackTitle: string,
  options: FetchMetadataOptions = {},
): Promise<Metadata> {
  const [general, page] = await Promise.all([
    client.fetch<GeneralSettings | null>(GENERAL_SETTINGS_QUERY),
    query
      ? client.fetch<PageSeoDocument | null>(query, options.params ?? {})
      : Promise.resolve(null),
  ])

  const seo = mergeSeo(general?.seo, page?.seo)
  const title = page?.title || fallbackTitle
  const description = seo.seo_description
  const socialImage = resolveSocialImage(seo.seo_image)
  const images = socialImage
    ? [{ url: socialImage, width: 800, height: 600, alt: seo.seo_image?.alt }]
    : undefined

  return {
    title,
    description,
    keywords: parseKeywords(seo.seo_keywords),
    openGraph: {
      type: "website",
      title,
      description,
      siteName: general?.webTitle,
      images,
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images,
    },
  }
}

export type { GeneralSettings, PageSeoDocument } from "./types"
