import { defineArrayMember, defineType } from "sanity"
import {
  DECORATORS,
  emailAnnotation,
  linkAnnotation,
  phoneAnnotation,
} from "./annotations"

/** Body copy with email, link and phone annotations. */
export default defineType({
  title: "Block Content",
  name: "blockContent",
  type: "array",
  of: [
    defineArrayMember({
      title: "Block",
      type: "block",
      styles: [{ title: "Normal", value: "normal" }],
      lists: [],
      marks: {
        decorators: DECORATORS,
        annotations: [emailAnnotation, linkAnnotation, phoneAnnotation],
      },
    }),
  ],
})
