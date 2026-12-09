import { defineField, defineType } from "sanity"
import {
  createImageField,
  createLinkField,
  createSeoField,
  createVideoField,
} from "../shared/fields"

/** Singleton — mounted in deskStructure as S.document().documentId("home"). */
export default defineType({
  name: "home",
  title: "Home",
  type: "document",
  groups: [
    // SEO first (first tab + first field), as in every TOMO project.
    { name: "seo", title: "SEO", default: true },
    { name: "content", title: "Content" },
  ],
  fields: [
    createSeoField({ group: "seo" }),
    defineField({
      name: "title",
      title: "Title",
      type: "string",
      group: "content",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "description",
      title: "Description",
      type: "blockContent",
      group: "content",
    }),
    createImageField({
      name: "image",
      title: "Image",
      group: "content",
      required: false,
    }),
    createVideoField({ name: "video", title: "Video", group: "content" }),
    createLinkField({ name: "cta", title: "Button", group: "content" }),
  ],
  preview: {
    prepare: () => ({ title: "Home" }),
  },
})
