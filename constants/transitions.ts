import type { Variants } from "framer-motion"

/** Cubic bezier wajib berbentuk tuple 4 angka agar cocok dengan tipe Easing. */
const ease: [number, number, number, number] = [0.83, 0, 0.17, 1]

export const fade: Variants = {
  initial: { opacity: 0 },
  enter: {
    opacity: 1,
    transition: { duration: 0.4, ease },
  },
  exit: {
    opacity: 0,
    transition: { duration: 0.4, ease },
  },
}
