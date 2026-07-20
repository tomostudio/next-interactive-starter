"use client"

import { AnimatePresence, motion } from "framer-motion"
import { usePathname } from "next/navigation"
import type { ReactNode } from "react"
import FrozenRoute from "./frozen-route"

/**
 * WORKAROUND SEMENTARA transisi halaman App Router — lihat catatan di
 * frozen-route.tsx. Hapus bersamaan begitu motion/Next beres.
 */
export default function PageAnimatePresence({
  children,
}: {
  children?: ReactNode
}) {
  const pathname = usePathname()

  return (
    <AnimatePresence
      mode="wait"
      onExitComplete={() => {
        window.scrollTo(0, 0)
      }}
    >
      <motion.div key={pathname}>
        <FrozenRoute>{children}</FrozenRoute>
      </motion.div>
    </AnimatePresence>
  )
}
