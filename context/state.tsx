"use client"

import {
  createContext,
  type Dispatch,
  type ReactNode,
  type SetStateAction,
  useContext,
  useMemo,
  useState,
} from "react"

/** Instance locomotive-scroll yang aktif; null sebelum scroll ter-init. */
type ScrollState = unknown

type AppContextValue = {
  scrollState: ScrollState
  setScrollState: Dispatch<SetStateAction<ScrollState>>
}

const AppContext = createContext<AppContextValue | null>(null)

export function ContextWrapper({ children }: { children: ReactNode }) {
  const [scrollState, setScrollState] = useState<ScrollState>(null)

  const value = useMemo(() => ({ scrollState, setScrollState }), [scrollState])

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>
}

export function useAppContext() {
  const context = useContext(AppContext)

  if (!context) {
    throw new Error("useAppContext harus dipakai di dalam <ContextWrapper>")
  }

  return context
}
