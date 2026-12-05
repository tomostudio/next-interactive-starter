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
      {/* Keyboard users jump past the header straight to the page content. */}
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:bg-white focus:px-4 focus:py-2 focus:text-black"
      >
        Skip to content
      </a>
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
