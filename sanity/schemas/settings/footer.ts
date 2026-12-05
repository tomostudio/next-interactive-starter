import { defineArrayMember, defineField, defineType } from "sanity"
import { httpUrlField } from "../shared/fields"

export default defineType({
  name: "footer",
  title: "Footer",
  type: "document",
  fields: [
    defineField({
      name: "description",
      title: "Description",
      type: "blockContent",
    }),
    defineField({
      name: "email",
      title: "Email",
      type: "string",
      validation: (Rule) => Rule.email(),
    }),
    defineField({
      name: "socials",
      title: "Social Media",
      type: "array",
      of: [
        defineArrayMember({
          type: "object",
          fields: [
            defineField({
              name: "name",
              title: "Name",
              type: "string",
              validation: (Rule) => Rule.required(),
            }),
            httpUrlField({ name: "link", title: "Link" }),
          ],
        }),
      ],
    }),
  ],
  preview: {
    prepare: () => ({ title: "Footer" }),
  },
})
