"use client"

import { usePathname } from "next/navigation"
import {
  createContext,
  type ReactNode,
  useContext,
  useEffect,
  useState,
} from "react"

interface AppContextValue {
  /** Every pathname visited in this session, oldest first. */
  historyPath: string[]
}

const AppContext = createContext<AppContextValue | null>(null)

/** Cross-page UI state only — CMS data comes from page.tsx as props. */
export function ContextWrapper({ children }: { children: ReactNode }) {
  const pathname = usePathname()
  const [historyPath, setHistoryPath] = useState<string[]>([])

  useEffect(() => {
    setHistoryPath((prev) => [...prev, pathname])
  }, [pathname])

  return (
    <AppContext.Provider value={{ historyPath }}>
      {children}
    </AppContext.Provider>
  )
}

export function useAppContext() {
  const context = useContext(AppContext)
  if (!context) {
    throw new Error("useAppContext must be used within <ContextWrapper>")
  }
  return context
}
