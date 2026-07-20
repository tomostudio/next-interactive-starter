import type { ReactNode } from "react"

export default function Container({ children }: { children?: ReactNode }) {
  return (
    <div className="px-6 lg:px-14 max-w-screen-3xl mx-auto w-full">
      {children}
    </div>
  )
}
