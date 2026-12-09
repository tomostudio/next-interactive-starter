import type { ReactNode } from "react"
import Link from "@/components/atoms/link"
import { type LinkValue, linkHref } from "@/utils/linkHref"

interface CmsLinkProps {
  link?: LinkValue | null
  /** Defaults to the link's label from the CMS. */
  children?: ReactNode
  className?: string
  onClick?: () => void
}

/**
 * A link field from the CMS (button, CTA, menu item) rendered through `Link`:
 * pages → next/link with aria-current, external URLs → new tab,
 * email/phone → mailto:/tel:. Renders nothing when the link points nowhere.
 */
const CmsLink = ({ link, children, className, onClick }: CmsLinkProps) => {
  const href = linkHref(link)
  if (!href) return null
  return (
    <Link
      href={href}
      newTab={!!link?.newTab}
      className={className}
      onClick={onClick}
    >
      {children ?? link?.label}
    </Link>
  )
}

export default CmsLink
