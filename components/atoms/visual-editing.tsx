"use client"

import { usePathname, useRouter } from "next/navigation"
import { VisualEditing as SanityVisualEditing } from "next-sanity/visual-editing"

/**
 * Click-to-edit overlays + live refresh while in draft mode. Mounted by
 * app/layout.tsx only when draft mode is on; never inside the Studio itself.
 *
 * next-sanity's default only refreshes on the Presentation tool's manual
 * refresh button — edits typed in the Studio ("mutation") are ignored unless
 * a `refresh` handler is given. This one re-renders the page on both, so the
 * preview follows the editor live without publishing. Pass `trailingSlash`
 * if next.config sets it.
 */
const VisualEditing = () => {
  const pathname = usePathname()
  const router = useRouter()
  if (pathname?.startsWith("/admin")) return null
  return (
    <SanityVisualEditing
      refresh={() => {
        router.refresh()
        // Lets the Presentation tool show "refreshing" until the new render lands.
        return new Promise((resolve) => setTimeout(resolve, 1000))
      }}
    />
  )
}

export default VisualEditing
