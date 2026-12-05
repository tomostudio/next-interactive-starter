"use client"

import { LayoutRouterContext } from "next/dist/shared/lib/app-router-context.shared-runtime"
import { type ReactNode, useContext, useRef } from "react"

/**
 * TEMPORARY workaround while `motion` exit animations misbehave on the App
 * Router: freezes the router context so the leaving page keeps rendering its
 * own content during the exit animation instead of the next route's.
 * Delete together with page-animate-presence once motion/Next fix it.
 */
const FrozenRoute = ({ children }: { children: ReactNode }) => {
  const context = useContext(LayoutRouterContext)
  const frozen = useRef(context).current

  if (!frozen) return children

  return (
    <LayoutRouterContext.Provider value={frozen}>
      {children}
    </LayoutRouterContext.Provider>
  )
}

export default FrozenRoute
