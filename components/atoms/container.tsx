import type { CSSProperties, ReactNode, Ref } from "react"
import { cn } from "@/utils/cn"

interface ContainerProps {
  children?: ReactNode
  /** Applied to the inner element, e.g. a scroll-trigger anchor. */
  id?: string
  /** Forwarded to the outer element. */
  ref?: Ref<HTMLElement>
  /** Applied to the outer element. */
  style?: CSSProperties
  withoutPadding?: boolean
  withoutMaxWidth?: boolean
  outerClassName?: string
  innerClassName?: string
}

/** Content-width wrapper (TOMO default padding + max width). */
const Container = ({
  children,
  id,
  ref,
  style,
  withoutPadding = false,
  withoutMaxWidth = false,
  outerClassName,
  innerClassName,
}: ContainerProps) => {
  return (
    <section
      ref={ref}
      style={style}
      className={cn(
        "relative w-full",
        !withoutPadding && "px-[15px] md:px-6 lg:px-[20px]",
        outerClassName,
      )}
    >
      <div
        id={id}
        className={cn(
          "relative mx-auto w-full",
          !withoutMaxWidth && "max-w-[1440px]",
          innerClassName,
        )}
      >
        {children}
      </div>
    </section>
  )
}

export default Container
