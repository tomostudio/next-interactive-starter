import {
  PortableText,
  type PortableTextComponents,
  type PortableTextProps,
} from "@portabletext/react"
import { stegaClean } from "next-sanity"
import Link from "@/components/atoms/link"
import SanityImage, {
  type SanityImageValue,
} from "@/components/atoms/sanity-image"
import { cn } from "@/utils/cn"

const href = (value?: string) => stegaClean(value ?? "")
const linkClass = "underline underline-offset-2"

/**
 * Renderers for blockContent: the link / email / phone annotations become real
 * links through `Link` (they rendered as plain text with PortableText's
 * defaults), images go through `SanityImage`. Styles and lists cover what a
 * project may add to the schema later.
 */
const components: PortableTextComponents = {
  marks: {
    link: ({ value, children }) => (
      <Link href={href(value?.url)} className={linkClass}>
        {children}
      </Link>
    ),
    addEmail: ({ value, children }) => (
      <Link href={href(value?.address)} className={linkClass}>
        {children}
      </Link>
    ),
    phoneNumber: ({ value, children }) => (
      <Link href={href(value?.number)} className={linkClass}>
        {children}
      </Link>
    ),
    underline: ({ children }) => <span className="underline">{children}</span>,
  },
  block: {
    normal: ({ children }) => <p>{children}</p>,
    h2: ({ children }) => <h2 className="text-3xl">{children}</h2>,
    h3: ({ children }) => <h3 className="text-2xl">{children}</h3>,
    blockquote: ({ children }) => (
      <blockquote className="border-l-2 pl-4 italic">{children}</blockquote>
    ),
  },
  list: {
    bullet: ({ children }) => <ul className="list-disc pl-5">{children}</ul>,
    number: ({ children }) => <ol className="list-decimal pl-5">{children}</ol>,
  },
  types: {
    image: ({ value }: { value: SanityImageValue & { caption?: string } }) => (
      <figure className="flex flex-col gap-2">
        <SanityImage
          image={value}
          sizes="(min-width: 768px) 720px, 100vw"
          className="h-auto w-full"
        />
        {value.caption && (
          <figcaption className="text-sm opacity-70">
            {value.caption}
          </figcaption>
        )}
      </figure>
    ),
  },
}

interface RichTextProps {
  value?: PortableTextProps["value"] | null
  className?: string
}

/** The single way to render Sanity rich text (blockContent). */
const RichText = ({ value, className }: RichTextProps) => {
  if (!value || (Array.isArray(value) && !value.length)) return null
  return (
    <div className={cn("flex flex-col gap-4", className)}>
      <PortableText value={value} components={components} />
    </div>
  )
}

export default RichText
