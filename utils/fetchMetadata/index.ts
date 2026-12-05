import type { Metadata } from "next"
import { sanityFetch } from "@/sanity/lib/fetch"
import type { SettingData } from "@/types"
import { type OptionalQueryEntry, resolveQueryConfig } from "@/utils/queryEntry"
import { SITE_BASE_URL } from "@/utils/siteUrl"
import {
  DEFAULT_TITLE,
  METADATA_SETTINGS_QUERY,
  SOCIAL_IMAGE,
} from "./constants"
import { socialImageUrl } from "./helpers"
import type { PageSeoData } from "./types"

/**
 * Builds a page's metadata from its SEO document, falling back field by field
 * to the general settings. A missing SEO document never fails the page.
 *
 * @param query     GROQ for the page's `{ title?, seo? }`, or null for none.
 * @param fallbackTitle Used when the query returns no `title`.
 * @param path      Route path for the canonical URL, e.g. "/career".
 */
export default async function fetchMetadata(
  query: OptionalQueryEntry,
  fallbackTitle?: string,
  path = "",
): Promise<Metadata> {
  const [settings, page] = await Promise.all([
    sanityFetch<SettingData>({
      query: METADATA_SETTINGS_QUERY,
      failSoft: true,
      stega: false,
    }),
    query
      ? sanityFetch<PageSeoData>({
          ...resolveQueryConfig(query),
          failSoft: true,
          stega: false,
        })
      : null,
  ])

  const webTitle = settings?.webTitle || DEFAULT_TITLE
  const pageTitle = page?.title || fallbackTitle
  const title = pageTitle ? `${pageTitle} | ${webTitle}` : webTitle

  const pageSeo = page?.seo
  const defaultSeo = settings?.seo
  const description = pageSeo?.seo_description || defaultSeo?.seo_description
  const keywords = pageSeo?.seo_keywords || defaultSeo?.seo_keywords
  const image = pageSeo?.seo_image?.asset
    ? pageSeo.seo_image
    : defaultSeo?.seo_image
  const imageUrl = socialImageUrl(image)
  const url = `${SITE_BASE_URL}${path}`

  return {
    title,
    description,
    keywords,
    alternates: { canonical: url },
    openGraph: {
      url,
      title,
      description,
      type: "website",
      siteName: webTitle,
      images: imageUrl
        ? [{ url: imageUrl, alt: image?.alt, ...SOCIAL_IMAGE }]
        : undefined,
    },
    twitter: {
      site: webTitle,
      card: "summary_large_image",
    },
  }
}
