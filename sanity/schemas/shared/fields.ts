import {
  defineArrayMember,
  defineField,
  type FieldDefinition,
  type ValidationContext,
} from "sanity"
import { LINKABLE_TYPES } from "@/utils/routes"

export const DEFAULT_ALT = "Project Name"

export const SEO_DESCRIPTION =
  "Search Engine Optimization allows to improve the ranking in search results."
export const SEO_TEXT_DESCRIPTION =
  "Describe this page in 50–160 characters (Google cuts longer ones off). It is shown on search engines and when the page is shared (e.g. Google or WhatsApp)."
export const SEO_KEYWORDS_DESCRIPTION =
  "Enter some keywords to describe this website (separated by commas)"
export const SEO_IMAGE_DESCRIPTION =
  "1200 x 628 | PNG / JPEG / WEBP | max 100kb. This image is what will be displayed on search engines or when this page is being shared (e.g. Google or WhatsApp)"

export const altField = defineField({
  title: "Alt Text",
  name: "alt",
  type: "string",
  initialValue: DEFAULT_ALT,
})

/** Editor-picked ratio stored on the image itself, read by the front end. */
export const aspectRatioField = defineField({
  title: "Aspect Ratio",
  name: "aspectRatio",
  type: "string",
  options: {
    list: [
      { title: "4/5", value: "4/5" },
      { title: "1/1", value: "1/1" },
    ],
    layout: "radio",
  },
  initialValue: "4/5",
})

/** `{ seo_description, seo_keywords, seo_image }` — read by fetchMetadata. */
export const createSeoField = ({
  group,
  title = "SEO",
  required = false,
  imageDescription = SEO_IMAGE_DESCRIPTION,
}: {
  group?: string
  title?: string
  /** General settings are the fallback, so they must be complete. */
  required?: boolean
  imageDescription?: string
} = {}) =>
  defineField({
    title,
    description: SEO_DESCRIPTION,
    name: "seo",
    type: "object",
    group,
    fields: [
      defineField({
        name: "seo_description",
        description: SEO_TEXT_DESCRIPTION,
        type: "text",
        rows: 3,
        title: "Description",
        validation: (Rule) => [
          ...(required ? [Rule.required()] : []),
          Rule.max(160).warning(
            "Longer than 160 characters — Google will cut it off in search results.",
          ),
          Rule.min(50).warning(
            "Shorter than 50 characters — a fuller description usually ranks and reads better.",
          ),
        ],
      }),
      defineField({
        name: "seo_keywords",
        description: SEO_KEYWORDS_DESCRIPTION,
        type: "string",
        title: "Keywords",
        validation: required ? (Rule) => Rule.required() : undefined,
      }),
      defineField({
        name: "seo_image",
        title: "Image",
        description: imageDescription,
        type: "image",
        options: { hotspot: true },
        validation: required ? (Rule) => Rule.required() : undefined,
        fields: [altField],
      }),
    ],
  })

/**
 * Image with an alt text field. `required` checks for an uploaded asset (an
 * image object can exist with only its alt filled in).
 */
export const createImageField = ({
  name,
  title,
  description,
  group,
  required = true,
  hotspot = true,
  extraFields = [],
  hidden,
}: {
  name: string
  title: string
  description?: string
  group?: string
  required?: boolean
  /** Enables the Studio crop + focal point tool (respected by the site). */
  hotspot?: boolean
  /** Rendered before the alt text field. */
  extraFields?: FieldDefinition[]
  hidden?: (context: { parent?: Record<string, unknown> }) => boolean
}) =>
  defineField({
    title,
    name,
    type: "image",
    description,
    group,
    hidden,
    options: { hotspot },
    validation: required
      ? (Rule) => Rule.custom((value) => (value?.asset ? true : "Required"))
      : undefined,
    fields: [...extraFields, altField],
  })

export const httpUrlField = ({
  name,
  title,
  description,
}: {
  name: string
  title: string
  description?: string
}) =>
  defineField({
    title,
    name,
    type: "url",
    description,
    validation: (Rule) => Rule.uri({ scheme: ["http", "https"] }).required(),
  })

type LinkKind = "internal" | "external" | "email" | "phone"
const kindOf = (context: { parent?: unknown }) =>
  (context.parent as { type?: LinkKind } | undefined)?.type
const requiredFor =
  (kind: LinkKind) => (value: unknown, context: ValidationContext) =>
    kindOf(context) === kind && !value ? "Required" : true

/**
 * Fields of a link: a page on this site (picked from the CMS, so it can't be
 * mistyped and follows slug changes), an external URL, an email or a phone
 * number. Rendered by `CmsLink` / `linkHref`. Query it with the page
 * dereferenced: `link { ..., internal-> { _type, "slug": slug.current } }`.
 */
export const linkFields = ({
  withLabel = true,
}: {
  withLabel?: boolean
} = {}) => [
  ...(withLabel
    ? [
        defineField({
          name: "label",
          title: "Label",
          type: "string",
          validation: (Rule) => Rule.required(),
        }),
      ]
    : []),
  defineField({
    name: "type",
    title: "Link to",
    type: "string",
    options: {
      list: [
        { title: "Page", value: "internal" },
        { title: "External URL", value: "external" },
        { title: "Email", value: "email" },
        { title: "Phone", value: "phone" },
      ],
      layout: "radio",
      direction: "horizontal",
    },
    initialValue: "internal",
    validation: (Rule) => Rule.required(),
  }),
  defineField({
    name: "internal",
    title: "Page",
    type: "reference",
    to: LINKABLE_TYPES.map((type) => ({ type })),
    hidden: (context) => kindOf(context) !== "internal",
    validation: (Rule) => Rule.custom(requiredFor("internal")),
  }),
  defineField({
    name: "url",
    title: "URL",
    type: "url",
    description: "Opens in a new tab.",
    hidden: (context) => kindOf(context) !== "external",
    validation: (Rule) =>
      Rule.uri({ scheme: ["http", "https"] }).custom(requiredFor("external")),
  }),
  defineField({
    name: "email",
    title: "Email",
    type: "string",
    hidden: (context) => kindOf(context) !== "email",
    validation: (Rule) => Rule.email().custom(requiredFor("email")),
  }),
  defineField({
    name: "phone",
    title: "Phone",
    type: "string",
    description: "With country code, e.g. +62 812 3456 7890",
    hidden: (context) => kindOf(context) !== "phone",
    validation: (Rule) =>
      Rule.regex(/^\+?[0-9 ()-]{6,}$/, { name: "phone number" }).custom(
        requiredFor("phone"),
      ),
  }),
  defineField({
    name: "newTab",
    title: "Open in a new tab",
    type: "boolean",
    initialValue: false,
    hidden: (context) => kindOf(context) !== "internal",
  }),
]

const linkPreview = {
  select: {
    label: "label",
    type: "type",
    page: "internal._type",
    url: "url",
    email: "email",
    phone: "phone",
  },
  prepare: ({
    label,
    type,
    page,
    url,
    email,
    phone,
  }: Record<string, string | undefined>) => ({
    title: label || "Link",
    subtitle:
      { internal: page, external: url, email, phone }[type ?? ""] ?? undefined,
  }),
}

/** A single link (button / CTA). */
export const createLinkField = ({
  name,
  title,
  description,
  group,
  required = false,
  withLabel = true,
}: {
  name: string
  title: string
  description?: string
  group?: string
  required?: boolean
  /** Off when the label comes from elsewhere (e.g. a card's title). */
  withLabel?: boolean
}) =>
  defineField({
    name,
    title,
    description,
    group,
    type: "object",
    fields: linkFields({ withLabel }),
    preview: linkPreview,
    validation: required ? (Rule) => Rule.required() : undefined,
  })

/** A link inside an array, e.g. a menu: `of: [linkArrayMember]`. */
export const linkArrayMember = defineArrayMember({
  name: "link",
  title: "Link",
  type: "object",
  fields: linkFields(),
  preview: linkPreview,
})

/**
 * Video uploaded to Sanity + a poster image (shown before playback, and
 * instead of the video for visitors who prefer reduced motion). Rendered by
 * `SanityVideo`. Query it as
 *   video { file { asset-> { url } }, poster { ..., asset-> { _id, url, metadata { lqip, dimensions } } } }
 */
export const createVideoField = ({
  name,
  title,
  description = "MP4 (H.264) or WebM. Keep background videos short and light — ideally under 10 MB, no sound needed.",
  group,
  required = false,
}: {
  name: string
  title: string
  description?: string
  group?: string
  required?: boolean
}) =>
  defineField({
    name,
    title,
    description,
    group,
    type: "object",
    fields: [
      defineField({
        name: "file",
        title: "Video",
        type: "file",
        options: { accept: "video/mp4,video/webm" },
        validation: required
          ? (Rule) => Rule.custom((value) => (value?.asset ? true : "Required"))
          : undefined,
      }),
      createImageField({
        name: "poster",
        title: "Poster",
        description: "First frame or a still from the video, same ratio.",
        required,
      }),
    ],
  })
