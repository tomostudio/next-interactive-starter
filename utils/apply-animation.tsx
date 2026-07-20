import { gsap } from "gsap/dist/gsap"
import ScrollTrigger from "gsap/dist/ScrollTrigger"
import isFunction from "@/utils/is-function"

/** Satu langkah timeline, mis. { to: [target, vars] } atau { call: fn }. */
type AnimationStep = Record<string, unknown>

export type TimelineFactory = () => {
  settings?: gsap.TimelineVars
  animation: AnimationStep[]
}

/** Sumber animasi: satu factory, banyak factory, atau peta media query. */
export type AnimationInput =
  | TimelineFactory
  | TimelineFactory[]
  | Record<string, TimelineFactory[]>

/** Jalankan tiap langkah ke timeline. Kunci pertama menentukan method gsap. */
function runSteps(tl: gsap.core.Timeline, steps: AnimationStep[]) {
  steps.forEach((step) => {
    const key = Object.keys(step)[0]
    const args = step[key]

    if (key === "to") {
      tl.to(...(args as Parameters<typeof tl.to>))
    } else if (key === "from") {
      tl.from(...(args as Parameters<typeof tl.from>))
    } else if (key === "set") {
      tl.set(...(args as Parameters<typeof tl.set>))
    } else if (key === "call") {
      tl.call(args as gsap.Callback)
    }
  })
}

/** Bangun timeline dari satu factory dan dorong ke daftar. */
function buildTimelines(anim: TimelineFactory | TimelineFactory[]) {
  const timelines: gsap.core.Timeline[] = []

  const push = (factory: TimelineFactory) => {
    const { settings, animation } = factory()
    const tl = gsap.timeline(settings)
    runSteps(tl, animation)
    timelines.push(tl)
  }

  if (Array.isArray(anim)) {
    anim.forEach(push)
  } else if (isFunction(anim)) {
    push(anim)
  }

  return timelines
}

const applyAnimation = ({ animation }: { animation: AnimationInput }) => {
  gsap.registerPlugin(ScrollTrigger)

  // Peta media query -> jalankan lewat gsap.matchMedia.
  if (animation instanceof Object && !Array.isArray(animation)) {
    const mm = gsap.matchMedia()

    Object.getOwnPropertyNames(animation).forEach((media) => {
      mm.add(media, () => {
        buildTimelines((animation as Record<string, TimelineFactory[]>)[media])
        return () => {}
      })
    })

    return mm
  }

  return gsap.context(() => {
    buildTimelines(animation)
  })
}

export default applyAnimation
