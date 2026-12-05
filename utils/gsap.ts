import { useGSAP } from "@gsap/react"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"

/**
 * OPTIONAL (studio preference; remove with gsap/@gsap/react if unused).
 * Single place GSAP plugins are registered. Import gsap / ScrollTrigger /
 * useGSAP from here (client components only) — useGSAP reverts every tween and
 * ScrollTrigger created inside it on unmount, so page transitions stay clean.
 */
gsap.registerPlugin(ScrollTrigger, useGSAP)

export { gsap, ScrollTrigger, useGSAP }
