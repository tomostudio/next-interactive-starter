/**
 * Project fonts through next/font/local: self-hosted, preloaded, with a
 * size-adjusted fallback so text doesn't jump when the font loads (less CLS).
 * Put the .woff2 files in styles/fonts/ and register them here, e.g.:
 *
 *   import localFont from "next/font/local"
 *
 *   const brandSans = localFont({
 *     src: [
 *       { path: "./fonts/BrandSans-Regular.woff2", weight: "400", style: "normal" },
 *       { path: "./fonts/BrandSans-Bold.woff2", weight: "700", style: "normal" },
 *     ],
 *     variable: "--font-brand-sans",
 *     display: "swap",
 *     fallback: ["ui-sans-serif", "system-ui", "sans-serif"],
 *   })
 *
 *   export const fontVariables = [brandSans.variable].join(" ")
 *
 * The variable is set on <html> (app/layout.tsx) and mapped to a Tailwind
 * family in styles/tailwind.css (`--font-sans: var(--font-brand-sans, …)`).
 * A font that only appears below the fold can pass `preload: false`.
 */
export const fontVariables = ""
