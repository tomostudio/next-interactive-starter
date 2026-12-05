"use client"

import { useEffect, useState } from "react"

/**
 * Tracks a CSS media query. Returns false on the server and on the first
 * client render, then the real match — same contract as MUI's useMediaQuery,
 * which this replaces.
 */
export const useMediaQuery = (query: string) => {
  const [matches, setMatches] = useState(false)

  useEffect(() => {
    const media = window.matchMedia(query)
    const update = () => setMatches(media.matches)
    update()
    media.addEventListener("change", update)
    return () => media.removeEventListener("change", update)
  }, [query])

  return matches
}
