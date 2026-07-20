import type { ReactNode } from "react"
import Container from "@/components/atoms/container"
import Footer, { type FooterData } from "@/components/organisms/footer"
import { cn } from "@/utils/cn"

type LayoutProps = {
  children?: ReactNode
  /** Turun dari page.tsx (footerAPI lewat fetchPageData) — Layout tidak fetch sendiri. */
  footerData?: FooterData
  mainClassName?: string
  withoutFooter?: boolean
  withoutPadding?: boolean
  withoutMaxWidth?: boolean
}

export default function Layout({
  children,
  footerData,
  mainClassName,
  withoutFooter,
  withoutPadding,
  withoutMaxWidth,
}: LayoutProps) {
  return (
    <>
      <main className={cn(mainClassName)}>
        <Container
          withoutPadding={withoutPadding}
          withoutMaxWidth={withoutMaxWidth}
        >
          {children}
        </Container>
      </main>

      {!withoutFooter && <Footer footerData={footerData} />}
    </>
  )
}
