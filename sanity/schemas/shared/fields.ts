import { defineField, type FieldDefinition } from "sanity"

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
