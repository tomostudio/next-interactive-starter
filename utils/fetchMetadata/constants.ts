import { defineQuery } from "next-sanity"

export const METADATA_SETTINGS_QUERY = defineQuery(
  `*[_type == "generalSettings"][0] { webTitle, seo }`,
)

/** Fallback when General Settings has no Website Title yet. */
export const DEFAULT_TITLE = "Project Name"

/** Social image size requested from the Sanity image pipeline. */
export const SOCIAL_IMAGE = { width: 1200, height: 628 }
