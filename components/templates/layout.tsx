"use client"

import { motion } from "motion/react"
import { usePathname } from "next/navigation"
import type { ReactNode } from "react"
import Container from "@/components/atoms/container"
import Footer from "@/components/organisms/footer"
import type { FooterData } from "@/types"
import { cn } from "@/utils/cn"

interface LayoutProps {
  children: ReactNode
  /** footerAPI from the page's fetchPageData(). */
  footerData?: FooterData | null
  mainClassName?: string
  withoutFooter?: boolean
  withoutPadding?: boolean
  withoutMaxWidth?: boolean
}

/** Outermost wrapper of every app/<page>/index.tsx: fades the page in. */
const Layout = ({
  children,
  footerData,
  mainClassName,
  withoutFooter = false,
  withoutPadding = false,
  withoutMaxWidth = false,
}: LayoutProps) => {
  const pathname = usePathname()

  return (
    <motion.main
      id="main"
      tabIndex={-1}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={
        pathname === "/"
          ? { duration: 0 }
          : { delay: 0.25, duration: 0.75, ease: [0.83, 0, 0.17, 1] }
      }
      className={cn("flex w-full flex-col", mainClassName)}
    >
      <Container
        withoutPadding={withoutPadding}
        withoutMaxWidth={withoutMaxWidth}
        innerClassName="flex flex-col"
      >
        {children}
      </Container>
      {!withoutFooter && <Footer footerData={footerData} />}
    </motion.main>
  )
}

export default Layout
