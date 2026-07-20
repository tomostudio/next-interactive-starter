"use client"

import { usePathname } from "next/navigation"
import { type ReactNode, Suspense } from "react"
import PageAnimatePresence from "@/components/organisms/HOC/page-animate-presence"
import Header from "@/components/organisms/header"
import { ContextWrapper } from "@/context/state"

/** Route yang render children langsung, tanpa shell website. */
const EXCLUDED_ROUTES = ["/admin"]

export default function Wrapper({ children }: { children: ReactNode }) {
  const pathname = usePathname()

  if (EXCLUDED_ROUTES.some((route) => pathname?.startsWith(route))) {
    return <>{children}</>
  }

  return (
    <ContextWrapper>
      {/*
        Header sengaja di LUAR Suspense & PageAnimatePresence supaya tidak ikut
        remount tiap pindah route.
      */}
      <Header />

      <Suspense fallback={null}>
        <PageAnimatePresence>{children}</PageAnimatePresence>
      </Suspense>
    </ContextWrapper>
  )
}
