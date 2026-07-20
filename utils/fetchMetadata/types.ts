import type { QueryParams } from "next-sanity"

export type SeoImage = {
  asset?: { _ref?: string; _id?: string }
  alt?: string
}

export type SeoFields = {
  seo_description?: string
  seo_keywords?: string
  seo_image?: SeoImage
}

export type GeneralSettings = {
  webTitle?: string
  seo?: SeoFields
}

/** Bentuk minimum yang diharapkan dari dokumen SEO milik halaman. */
export type PageSeoDocument = {
  title?: string
  seo?: SeoFields
}

export type FetchMetadataOptions = {
  params?: QueryParams
}
