"use client"

import { type LenisRef, ReactLenis, useLenis } from "lenis/react"
import { useReducedMotion } from "motion/react"
import { type ReactNode, useEffect, useRef } from "react"
import { gsap, ScrollTrigger } from "@/utils/gsap"

/** Keeps ScrollTrigger positions in sync with Lenis on every scroll. */
const ScrollTriggerSync = () => {
  useLenis(ScrollTrigger.update)
  return null
}

/**
 * Smooth scrolling (Lenis) on the window, driven by GSAP's ticker so Lenis and
 * ScrollTrigger share one animation loop (official Lenis + GSAP recipe).
 * Disabled entirely for visitors who prefer reduced motion.
 */
const SmoothScroll = ({ children }: { children: ReactNode }) => {
  const reduceMotion = useReducedMotion()
  const lenisRef = useRef<LenisRef>(null)

  useEffect(() => {
    if (reduceMotion) return
    const update = (time: number) => lenisRef.current?.lenis?.raf(time * 1000)
    gsap.ticker.add(update)
    gsap.ticker.lagSmoothing(0)
    return () => {
      gsap.ticker.remove(update)
      gsap.ticker.lagSmoothing(500, 33)
    }
  }, [reduceMotion])

  if (reduceMotion) return children

  return (
    <ReactLenis root options={{ autoRaf: false, anchors: true }} ref={lenisRef}>
      <ScrollTriggerSync />
      {children}
    </ReactLenis>
  )
}

export default SmoothScroll
