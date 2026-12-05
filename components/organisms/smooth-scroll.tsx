"use client"

import { type LenisRef, ReactLenis, useLenis } from "lenis/react"
import { useReducedMotion } from "motion/react"
import { type ReactNode, useEffect, useRef } from "react"
import { PAGE_TRANSITION_EVENT } from "@/components/organisms/HOC/page-animate-presence"
import { gsap, ScrollTrigger } from "@/utils/gsap"

/**
 * Keeps ScrollTrigger in sync with Lenis on every scroll, and after a page
 * transition jumps Lenis to the top and re-measures every ScrollTrigger.
 */
const ScrollTriggerSync = () => {
  const lenis = useLenis(ScrollTrigger.update)
  useEffect(() => {
    const onTransition = () => {
      lenis?.scrollTo(0, { immediate: true, force: true })
      ScrollTrigger.refresh()
    }
    window.addEventListener(PAGE_TRANSITION_EVENT, onTransition)
    return () => window.removeEventListener(PAGE_TRANSITION_EVENT, onTransition)
  }, [lenis])
  return null
}

/**
 * OPTIONAL (studio preference) — smooth scrolling (Lenis) on the window, driven
 * by GSAP's ticker so Lenis and ScrollTrigger share one animation loop
 * (official Lenis + GSAP recipe). Disabled for visitors who prefer reduced
 * motion. Not every project needs it: see "Interaksi (opsional)" in README.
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
