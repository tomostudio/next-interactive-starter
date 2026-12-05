"use client"

import { usePathname } from "next/navigation"
import { VisualEditing as SanityVisualEditing } from "next-sanity/visual-editing"

/**
 * Click-to-edit overlays + live refresh while in draft mode. Mounted by
 * app/layout.tsx only when draft mode is on; never inside the Studio itself.
 */
const VisualEditing = () => {
  const pathname = usePathname()
  if (pathname?.startsWith("/admin")) return null
  return <SanityVisualEditing />
}

export default VisualEditing
