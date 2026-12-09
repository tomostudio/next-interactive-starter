"use client"

import { usePathname } from "next/navigation"
import { useVisualEditingEnvironment } from "next-sanity/hooks"

/**
 * Shown when the site is in draft mode OUTSIDE the Studio's Presentation tab
 * (e.g. a preview link opened in a normal tab): the visitor sees unpublished
 * changes and could take them for the live site. "Exit" leaves draft mode and
 * returns to the same page. Inside Presentation the Studio already says so.
 */
const DraftModeBanner = () => {
  const environment = useVisualEditingEnvironment()
  const pathname = usePathname()
  if (environment !== "standalone" || pathname?.startsWith("/admin"))
    return null

  return (
    <div
      role="status"
      className="fixed bottom-4 left-1/2 z-[100] flex -translate-x-1/2 items-center gap-3 rounded-full bg-black px-4 py-2 text-sm whitespace-nowrap text-white shadow-lg"
    >
      <span>Draft preview — showing unpublished changes</span>
      <a
        href={`/api/draft-mode/disable?redirect=${encodeURIComponent(pathname ?? "/")}`}
        className="font-medium underline underline-offset-2"
      >
        Exit
      </a>
    </div>
  )
}

export default DraftModeBanner
