import { defineQuery } from "next-sanity"

export const SETTINGS_QUERY = defineQuery(`*[_type == "generalSettings"][0] {
  ...,
  menu[] { ..., internal-> { _type, "slug": slug.current } }
}`)
export const FOOTER_QUERY = defineQuery(`*[_type == "footer"][0]`)

/** Fetched for every page: settings feed the header & metadata, footer feeds <Footer>. */
export const BASE_QUERIES = {
  settingAPI: SETTINGS_QUERY,
  footerAPI: FOOTER_QUERY,
}
