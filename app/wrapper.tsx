"use client"

import { usePathname } from "next/navigation"
import { type ReactNode, Suspense } from "react"
import PageAnimatePresence from "@/components/organisms/HOC/page-animate-presence"
import Header from "@/components/organisms/header"
import SmoothScroll from "@/components/organisms/smooth-scroll"
import { ContextWrapper } from "@/context/state"
import type { SettingData } from "@/types"

interface WrapperProps {
  children: ReactNode
  settingAPI: SettingData | null
}

const Wrapper = ({ children, settingAPI }: WrapperProps) => {
  const pathname = usePathname()

  // Sanity Studio brings its own shell.
  if (pathname.startsWith("/admin")) return children

  return (
    <ContextWrapper>
      <SmoothScroll>
        {/* Outside Suspense and the presence so it never remounts on navigation. */}
        <Header settingAPI={settingAPI} />
        <Suspense fallback={null}>
          <PageAnimatePresence>{children}</PageAnimatePresence>
        </Suspense>
      </SmoothScroll>
    </ContextWrapper>
  )
}

export default Wrapper
