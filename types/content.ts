import type { LinkValue } from "@/utils/linkHref"
import type { PortableRichText, SanityImage } from "./sanity"

export interface SeoData {
  seo_description?: string
  seo_keywords?: string
  seo_image?: SanityImage
}

/** `generalSettings` — fetched on every page as `settingAPI`. */
export interface SettingData {
  webTitle?: string
  seo?: SeoData
  menu?: (LinkValue & { _key?: string })[]
}

export interface SocialLink {
  _key?: string
  name?: string
  link?: string
}

/** `footer` — fetched on every page as `footerAPI`. */
export interface FooterData {
  description?: PortableRichText
  email?: string
  socials?: SocialLink[]
}
