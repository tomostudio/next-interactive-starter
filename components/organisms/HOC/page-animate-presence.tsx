"use client"

import { AnimatePresence, motion } from "motion/react"
import { usePathname } from "next/navigation"
import type { ReactNode } from "react"
import FrozenRoute from "./frozen-route"

/** Fired after the old page has exited and scroll is reset (optional listeners, e.g. smooth-scroll). */
export const PAGE_TRANSITION_EVENT = "page-transition-complete"

/**
 * TEMPORARY workaround (see frozen-route): keys the page by pathname so the
 * old page plays its exit before the new one mounts, then resets scroll.
 */
const PageAnimatePresence = ({ children }: { children: ReactNode }) => {
  const pathname = usePathname()

  const onExitComplete = () => {
    window.scrollTo(0, 0)
    window.dispatchEvent(new Event(PAGE_TRANSITION_EVENT))
  }

  return (
    <AnimatePresence mode="wait" onExitComplete={onExitComplete}>
      <motion.div key={pathname}>
        <FrozenRoute>{children}</FrozenRoute>
      </motion.div>
    </AnimatePresence>
  )
}

export default PageAnimatePresence
