import { stegaClean } from "next-sanity"
import { hrefForDocument } from "@/utils/routes"

/**
 * A link field from the CMS (`linkFields` in sanity/schemas/shared/fields.ts),
 * queried as `link { ..., internal-> { _type, "slug": slug.current } }`.
 */
export interface LinkValue {
  label?: string | null
  type?: string | null
  internal?: { _type?: string | null; slug?: string | null } | null
  url?: string | null
  email?: string | null
  phone?: string | null
  newTab?: boolean | null
}

/**
 * The href of a CMS link, or null when it points nowhere (empty field, or a
 * page type missing from `utils/routes.ts`). Values are stega-cleaned: in
 * draft mode they carry invisible Visual Editing markers that break URLs.
 */
export const linkHref = (link?: LinkValue | null): string | null => {
  switch (stegaClean(link?.type)) {
    case "internal":
      return hrefForDocument(
        stegaClean(link?.internal?._type),
        stegaClean(link?.internal?.slug),
      )
    case "external":
      return stegaClean(link?.url) || null
    case "email": {
      const email = stegaClean(link?.email)?.trim()
      return email ? `mailto:${email}` : null
    }
    case "phone": {
      const phone = stegaClean(link?.phone)?.replace(/[^\d+]/g, "")
      return phone ? `tel:${phone}` : null
    }
    default:
      return null
  }
}
