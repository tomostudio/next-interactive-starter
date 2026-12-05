"use client"

import { domAnimation, LazyMotion, m } from "motion/react"
import { useRef } from "react"
import Layout from "@/components/templates/layout"
import type { FooterData } from "@/types"
import { gsap, useGSAP } from "@/utils/gsap"

const CARDS = ["Lenis", "GSAP ScrollTrigger", "Motion", "Sass + Tailwind"]

/**
 * Reference patterns for interactive sites (Lenis smooth scroll is global, see
 * components/organisms/smooth-scroll). Copy what you need, then delete
 * `app/examples/`.
 */
const ScrollExample = ({ footerAPI }: { footerAPI: FooterData | null }) => {
  const scope = useRef<HTMLDivElement>(null)

  // GSAP: scroll-triggered reveal + scrubbed parallax. matchMedia skips both
  // for reduced motion; useGSAP reverts everything on unmount.
  useGSAP(
    () => {
      const mm = gsap.matchMedia()
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from(".js-card", {
          y: 80,
          opacity: 0,
          duration: 0.8,
          ease: "power3.out",
          stagger: 0.12,
          scrollTrigger: { trigger: ".js-cards", start: "top 80%" },
        })
        gsap.to(".js-parallax", {
          yPercent: -30,
          ease: "none",
          scrollTrigger: { trigger: ".js-parallax-wrap", scrub: true },
        })
      })
    },
    { scope },
  )

  return (
    <LazyMotion features={domAnimation} strict>
      <Layout footerData={footerAPI} mainClassName="pt-16">
        <div ref={scope} className="flex flex-col gap-32 py-20">
          <m.h1
            className="text-4xl md:text-6xl"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
          >
            Scroll & animation examples
          </m.h1>

          <section className="js-cards grid gap-6 md:grid-cols-2">
            {CARDS.map((title) => (
              <div
                key={title}
                className="js-card rounded-2xl bg-black p-10 text-white"
              >
                <h2 className="text-2xl">{title}</h2>
              </div>
            ))}
          </section>

          <section className="js-parallax-wrap relative h-[60vh] overflow-hidden rounded-2xl bg-neutral-200">
            <div className="js-parallax absolute inset-x-0 top-1/4 text-center text-3xl text-neutral-900">
              Parallax (GSAP scrub)
            </div>
          </section>

          <m.p
            className="max-w-xl text-xl"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.6 }}
            transition={{ duration: 0.6 }}
          >
            Motion whileInView — for simple one-off reveals without GSAP.
          </m.p>
        </div>
      </Layout>
    </LazyMotion>
  )
}

export default ScrollExample
