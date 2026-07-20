"use client"

import { useEffect } from "react"
import applyAnimation, { type AnimationInput } from "@/utils/apply-animation"

export default function useScrollTriggerApplyAnimation(
  animationObj: AnimationInput,
) {
  useEffect(() => {
    const animation = applyAnimation({ animation: animationObj })
    return () => animation.revert()
  }, [animationObj])
}
