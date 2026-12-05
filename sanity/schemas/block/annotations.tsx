import type { ReactNode } from "react"
import { HiOutlineLink, HiOutlineMail, HiOutlinePhone } from "react-icons/hi"
import { type BlockAnnotationProps, defineArrayMember } from "sanity"

const renderWithIcon = (props: BlockAnnotationProps, icon: ReactNode) => (
  <span>
    {props.renderDefault(props)}&nbsp;
    {icon}
    &nbsp;
  </span>
)

export const linkAnnotation = defineArrayMember({
  title: "Link",
  name: "link",
  type: "object",
  icon: () => <HiOutlineLink />,
  components: {
    annotation: (props) => renderWithIcon(props, <HiOutlineLink />),
  },
  fields: [
    {
      title: "URL",
      name: "url",
      type: "url",
      validation: (Rule) => Rule.uri({ scheme: ["http", "https"] }).required(),
    },
  ],
})

export const emailAnnotation = defineArrayMember({
  title: "Email",
  name: "addEmail",
  type: "object",
  icon: () => <HiOutlineMail />,
  components: {
    annotation: (props) => renderWithIcon(props, <HiOutlineMail />),
  },
  fields: [
    {
      title: "Address",
      name: "address",
      type: "url",
      validation: (Rule) => Rule.uri({ scheme: ["mailto"] }).required(),
    },
  ],
})

export const phoneAnnotation = defineArrayMember({
  title: "Phone Number",
  name: "phoneNumber",
  type: "object",
  icon: () => <HiOutlinePhone />,
  components: {
    annotation: (props) => renderWithIcon(props, <HiOutlinePhone />),
  },
  fields: [
    {
      title: "Number",
      name: "number",
      type: "url",
      validation: (Rule) => Rule.uri({ scheme: ["tel"] }).required(),
    },
  ],
})

export const DECORATORS = [
  { title: "Strong", value: "strong" },
  { title: "Emphasis", value: "em" },
  { title: "Underline", value: "underline" },
]
