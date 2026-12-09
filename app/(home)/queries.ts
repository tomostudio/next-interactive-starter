import { defineQuery } from "next-sanity"

export const HOME_PAGE_QUERY = defineQuery(`
  *[_type == "home"][0] {
    title,
    description,
    image { ..., asset-> { _id, url, metadata { lqip, dimensions } } },
    video {
      file { asset-> { url } },
      poster { ..., asset-> { _id, url, metadata { lqip, dimensions } } }
    },
    cta { ..., internal-> { _type, "slug": slug.current } }
  }
`)

export const HOME_METADATA_QUERY = defineQuery(`*[_type == "home"][0] { seo }`)
