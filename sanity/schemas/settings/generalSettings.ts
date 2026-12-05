import { defineField, defineType } from "sanity"
import { createSeoField } from "../shared/fields"

export default defineType({
  name: "generalSettings",
  title: "General",
  type: "document",
  initialValue: () => ({ webTitle: "Project Name" }),
  fields: [
    defineField({
      name: "webTitle",
      title: "Website Title",
      type: "string",
      validation: (Rule) => Rule.required(),
    }),
    createSeoField({
      title: "Default SEO",
      required: true,
    }),
  ],
  preview: {
    prepare: () => ({ title: "General" }),
  },
})
