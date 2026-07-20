import gsap from "gsap"
import { ScrollTrigger } from "gsap/dist/ScrollTrigger"
import { forwardRef, type ReactNode, useEffect, useState } from "react"
import { useLocomotiveScroll } from "react-locomotive-scroll"
import isFunction from "@/utils/is-function"

/** Satu langkah timeline, mis. { to: [target, vars] } atau { call: fn }. */
type AnimationStep = Record<string, unknown>

type TimelineFactory = () => {
  settings?: gsap.TimelineVars
  elem?: gsap.TweenTarget
  animation: AnimationStep[]
}

/** Sumber animasi: satu factory, banyak factory, atau peta media query. */
type AnimationInput =
  | TimelineFactory
  | TimelineFactory[]
  | Record<string, TimelineFactory[]>

type ScrollTriggerWrapperProps = {
  children?: ReactNode
  animation: AnimationInput
  locomotive?: boolean
}

const ScrollTriggerWrapper = forwardRef<HTMLElement, ScrollTriggerWrapperProps>(
  (props, _ref) => {
    const { scroll } = useLocomotiveScroll()
    const { children, animation, locomotive } = props
    const [scrollInitState, setScrollInit] = useState(false)

    // Initiate Scrolltrigger
    gsap.registerPlugin(ScrollTrigger)

    // init scroll
    useEffect(() => {
      if (!locomotive) {
        return
      }

      if (scroll && !scrollInitState) {
        setScrollInit(true)

        // each time Locomotive Scroll updates, tell ScrollTrigger to update too (sync positioning)
        scroll.on("scroll", ScrollTrigger.update)

        let scrollerQuery = `#${scroll.el.id}`
        if (!scrollerQuery) {
          scrollerQuery = `.${scroll.el.className.replace(/ /g, ".")}`
        }

        // INIT SCROLLTRIGGER
        ScrollTrigger.scrollerProxy(scrollerQuery, {
          scrollTop(value) {
            return typeof value !== "undefined"
              ? scroll.scrollTo(value, { duration: 0, disableLerp: true })
              : scroll.scroll.instance.scroll.y
          }, // we don't have to define a scrollLeft because we're only scrolling vertically.
          getBoundingClientRect() {
            return {
              top: 0,
              left: 0,
              width: window.innerWidth,
              height: window.innerHeight,
            }
          },
          // LocomotiveScroll handles things completely differently on mobile devices - it doesn't even transform the container at all! So to get the correct behavior and avoid jitters, we should pin things with position: fixed on mobile. We sense it by checking to see if there's a transform applied to the container (the LocomotiveScroll-controlled element).
          pinType: document.querySelector<HTMLElement>(scrollerQuery)?.style
            ?.transform
            ? "transform"
            : "fixed",
        })
      }

      return () => {
        setScrollInit(false)
      }
    }, [locomotive, scroll, scrollInitState])

    // init timeilne / animation
    useEffect(() => {
      if (locomotive && !scrollInitState) {
        return
      }

      const ctx = gsap.context(() => {
        const resetAnimation = () => {
          //Get All Timeline and Clear
          gsap.globalTimeline.clear()

          if (currentTL) {
            Object.entries(currentTL).forEach(([key, tl]) => {
              // go through each timeline.
              tl.forEach((eachTL) => {
                // kill timeline
                eachTL.pause(0).kill()
              })
              // delete cleared object
              delete currentTL[key]
            })
          }

          //Get All Scroll Trigger and Clear
          const allTrigger = ScrollTrigger.getAll()
          allTrigger.forEach((trigger) => {
            trigger.kill(true)
          })

          //Clear Array
          tlSaveStyle = []
        }
        let tlSaveStyle: gsap.TweenTarget[] = []
        const currentTL: Record<string, gsap.core.Timeline[]> = {}

        const applyAnimation = ({
          anim,
          tl = [],
          ss,
        }: {
          anim: AnimationInput | TimelineFactory[]
          tl?: gsap.core.Timeline[]
          ss?: gsap.TweenTarget[]
        }) => {
          // Anim = animation
          // tl = timeline to push
          // ss = save style
          if (anim) {
            // check if there are multiple animation
            if (Array.isArray(anim)) {
              // run multiple animation command
              anim.forEach((each_anim) => {
                // push each animation into array.
                // pushing animation = running the animation.
                const { settings, elem, animation } = each_anim()

                tl.push(gsap.timeline(settings))

                if (ss && elem) ss.push(elem)

                animation.forEach((a: AnimationStep) => {
                  const k = Object.keys(a)[0]
                  if (k === "to") {
                    tl.at(-1)?.to(
                      ...(a[k] as Parameters<gsap.core.Timeline["to"]>),
                    )
                  } else if (k === "from") {
                    tl.at(-1)?.from(
                      ...(a[k] as Parameters<gsap.core.Timeline["from"]>),
                    )
                  } else if (k === "set") {
                    tl.at(-1)?.set(
                      ...(a[k] as Parameters<gsap.core.Timeline["set"]>),
                    )
                  } else if (k === "call") {
                    tl.at(-1)?.call(a[k] as gsap.Callback)
                  }
                })
              })
            }

            return tl
          } else if (isFunction(anim)) {
            // pull object
            const { settings, elem, animation } = (anim as TimelineFactory)()

            // push to array
            tl.push(gsap.timeline(settings))

            if (ss && elem) ss.push(elem)

            animation.forEach((a: AnimationStep) => {
              const k = Object.keys(a)[0]
              if (k === "to") {
                tl.at(-1)?.to(...(a[k] as Parameters<gsap.core.Timeline["to"]>))
              } else if (k === "from") {
                tl.at(-1)?.from(
                  ...(a[k] as Parameters<gsap.core.Timeline["from"]>),
                )
              }
            })
          }

          return tl
        }

        if (animation instanceof Object && !Array.isArray(animation)) {
          const _property = Object.getOwnPropertyNames(animation)

          //Create Array for Match Media
          const stMatchMedia: { media: string; function: () => () => void }[] =
            []

          // fill animation
          _property.forEach((p, _id) => {
            // push animation to object

            const pushData = {
              media: p,
              function: () => {
                //run apply animation function

                currentTL[`${p}`] = applyAnimation({
                  anim: (animation as Record<string, TimelineFactory[]>)[p],
                  ss: tlSaveStyle,
                })

                return () => {
                  tlSaveStyle.forEach((ss) => {
                    gsap.set(ss, { clearProps: true })
                  })

                  ScrollTrigger.refresh(true)
                  //Kill All Timeline during breakpoint
                  if (currentTL[`${p}`])
                    currentTL[`${p}`].forEach((eachTL) => {
                      eachTL.pause(0).kill()
                      eachTL.clear()
                    })

                  delete currentTL[`${p}`]
                }
              },
            }
            stMatchMedia.push(pushData)
          })

          // console.log(stMatchMedia);

          // RUN Scrolltrigger MatchMedia
          const mm = gsap.matchMedia()

          stMatchMedia.forEach((mediaQuery) => {
            mm.add(mediaQuery.media, mediaQuery.function)
          })
        } else {
          // Fill Animation normally, no breakpoints
          resetAnimation()
          currentTL.global = applyAnimation({ anim: animation })
        }
      })
      return () => {
        ctx.revert()
      }
    }, [animation, locomotive, scrollInitState])

    return <>{children}</>
  },
)

export default ScrollTriggerWrapper
