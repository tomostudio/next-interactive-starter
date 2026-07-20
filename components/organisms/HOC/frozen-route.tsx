"use client"

import { LayoutRouterContext } from "next/dist/shared/lib/app-router-context.shared-runtime"
import { type ReactNode, useContext, useRef } from "react"

/**
 * WORKAROUND SEMENTARA transisi halaman App Router — hanya selama package
 * `motion` masih bermasalah di Next.js terbaru. Hapus begitu motion/Next beres,
 * dan jangan jadikan pola untuk hal lain.
 *
 * App Router langsung mengganti isi LayoutRouterContext begitu route berubah,
 * sehingga halaman yang keluar ikut ter-unmount sebelum animasi exit selesai.
 * Membekukan context lewat useRef membuat halaman lama tetap ter-render
 * selama AnimatePresence menjalankan exit.
 */
export default function FrozenRoute({ children }: { children?: ReactNode }) {
  const context = useContext(LayoutRouterContext)
  const frozen = useRef(context).current

  return (
    <LayoutRouterContext.Provider value={frozen}>
      {children}
    </LayoutRouterContext.Provider>
  )
}
