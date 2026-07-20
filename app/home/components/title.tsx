import type { ReactNode } from "react"

export default function Title({ children }: { children?: ReactNode }) {
  return (
    <h1 className="font-bold text-2xl md:text-3xl xl:text-4xl mb-4">
      {children}
    </h1>
  )
}
