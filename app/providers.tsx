import type { ReactNode } from "react"

;("use client")

import { ContextWrapper } from "context/state"

export default function Providers({ children }: { children: ReactNode }) {
  return <ContextWrapper>{children}</ContextWrapper>
}
