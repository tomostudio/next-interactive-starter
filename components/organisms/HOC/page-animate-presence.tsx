"use client"

import { useLenis } from "lenis/react"
import { AnimatePresence, motion } from "motion/react"
import { usePathname } from "next/navigation"
import type { ReactNode } from "react"
import { ScrollTrigger } from "@/utils/gsap"
import FrozenRoute from "./frozen-route"

/**
 * TEMPORARY workaround (see frozen-route): keys the page by pathname so the
 * old page plays its exit before the new one mounts, then resets scroll
 * (through Lenis when smooth scroll is on) and re-measures ScrollTriggers.
 */
const PageAnimatePresence = ({ children }: { children: ReactNode }) => {
  const pathname = usePathname()
  const lenis = useLenis()

  const onExitComplete = () => {
    if (lenis) lenis.scrollTo(0, { immediate: true, force: true })
    else window.scrollTo(0, 0)
    ScrollTrigger.refresh()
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
