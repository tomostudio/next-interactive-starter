"use client"

import type { Route } from "next"
import NextLink from "next/link"
import { usePathname } from "next/navigation"
import type { ReactNode } from "react"

/** Absolute http(s) URLs are external; paths, #hash, mailto: and tel: are not. */
export const isExternalHref = (href: string) => /^https?:\/\//.test(href)

interface LinkProps {
  href: string
  children: ReactNode
  className?: string
  /** Force a new tab for an internal href (external URLs always open one). */
  newTab?: boolean
  onClick?: () => void
}

/**
 * The single link component (CMS links are plain strings):
 * - external → new tab with rel="noopener noreferrer"
 * - mailto:/tel: → plain <a>
 * - internal → next/link with aria-current="page" on the active route
 */
const Link = ({ href, children, className, newTab, onClick }: LinkProps) => {
  const pathname = usePathname()

  if (isExternalHref(href) || newTab) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className={className}
        onClick={onClick}
      >
        {children}
      </a>
    )
  }
  if (/^(mailto|tel):/.test(href)) {
    return (
      <a href={href} className={className} onClick={onClick}>
        {children}
      </a>
    )
  }
  const active = pathname === href.split(/[?#]/)[0]
  return (
    <NextLink
      href={href as Route}
      aria-current={active ? "page" : undefined}
      className={className}
      onClick={onClick}
    >
      {children}
    </NextLink>
  )
}

export default Link
