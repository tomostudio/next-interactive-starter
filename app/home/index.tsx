"use client"

import { domAnimation, LazyMotion, m } from "framer-motion"
import { useRef } from "react"
import { LocomotiveScrollProvider } from "react-locomotive-scroll"
import PushScrollGlobal from "@/components/organisms/push-scroll-global"
import ScrollTriggerWrapper from "@/components/organisms/scrolltrigger"
import Layout from "@/components/templates/layout"
import { fade } from "@/constants/transitions"
import useRegisterScrollTrigger from "@/hooks/use-register-scroll-trigger"
import Article from "./components/article"
import { animationObj } from "./utils/animation"

export default function HomePageContent() {
  const containerRef = useRef(null)

  useRegisterScrollTrigger()

  return (
    <LocomotiveScrollProvider
      options={{ smooth: true, lerp: 0.05 }}
      containerRef={containerRef}
      watch={[]}
    >
      <PushScrollGlobal />
      <div data-scroll-container ref={containerRef} id="scroll-container">
        <div data-scroll-section>
          <Layout withoutPadding withoutMaxWidth>
            <ScrollTriggerWrapper animation={animationObj} locomotive>
              <LazyMotion features={domAnimation}>
                <m.div initial="initial" animate="enter" exit="exit">
                  <m.section
                    variants={fade}
                    className="scrollsection relative h-screen-half w-full flex justify-center items-center p-10"
                  >
                    <div className="w-full h-full line bg-yellow-200 bg-opacity-0 md:bg-opacity-100" />
                    <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 text-xl text-center px-4">
                      Scroll and Watch the Bar Moves
                    </div>
                  </m.section>

                  <m.div
                    variants={fade}
                    className="mb-12 md:mb-16 xl:mb-24 pt-24 md:pt-20"
                  >
                    <Article />
                  </m.div>
                </m.div>
              </LazyMotion>
            </ScrollTriggerWrapper>
          </Layout>
        </div>
      </div>
    </LocomotiveScrollProvider>
  )
}
