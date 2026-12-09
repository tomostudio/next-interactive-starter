"use client"

import { stegaClean } from "next-sanity"
import { useEffect, useRef } from "react"
import { urlForImage } from "@/sanity/lib/image"
import { cn } from "@/utils/cn"
import type { SanityImageValue } from "./sanity-image"

/**
 * A video field from the CMS (`createVideoField`), queried as
 *   video { file { asset-> { url } }, poster { ..., asset-> { _id, url, metadata { lqip, dimensions } } } }
 */
export interface SanityVideoValue {
  file?: { asset?: { url?: string | null } | null } | null
  poster?: SanityImageValue | null
}

interface SanityVideoProps {
  video?: SanityVideoValue | null
  /**
   * "background" (default): muted, looping, no controls, plays only while on
   * screen. "player": native controls, the visitor presses play.
   */
  mode?: "background" | "player"
  /** Accessible name for a player video (background videos are decorative). */
  label?: string
  /** Fill the nearest positioned parent (object-cover) instead of using the poster's ratio. */
  fill?: boolean
  /** Above the fold (e.g. hero): start loading right away. */
  preload?: boolean
  /** Poster width requested from the Sanity CDN. */
  posterWidth?: number
  className?: string
}

/**
 * The single way to render a CMS video. Background videos are muted +
 * playsInline (required for autoplay on iPhone), pause when scrolled out of
 * view, and stay on the poster for visitors who prefer reduced motion.
 */
const SanityVideo = ({
  video,
  mode = "background",
  label,
  fill = false,
  preload = false,
  posterWidth = 1600,
  className,
}: SanityVideoProps) => {
  const ref = useRef<HTMLVideoElement>(null)
  const background = mode === "background"
  const src = stegaClean(video?.file?.asset?.url)
  const poster = video?.poster?.asset?.url
    ? urlForImage(video.poster as never)
        .width(posterWidth)
        .url()
    : undefined
  const dims = video?.poster?.asset?.metadata?.dimensions

  useEffect(() => {
    const el = ref.current
    if (!el || !background) return
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return
    // React doesn't always reflect `muted` as an attribute; autoplay needs it.
    el.muted = true
    const observer = new IntersectionObserver(([entry]) => {
      if (entry?.isIntersecting) el.play().catch(() => {})
      else el.pause()
    })
    observer.observe(el)
    return () => observer.disconnect()
  }, [background])

  if (!src) return null

  return (
    <video
      ref={ref}
      src={src}
      poster={poster}
      preload={preload ? "auto" : background ? "none" : "metadata"}
      playsInline
      {...(background
        ? { muted: true, loop: true, "aria-hidden": true, tabIndex: -1 }
        : { controls: true, "aria-label": label })}
      style={
        !fill && dims?.width && dims.height
          ? { aspectRatio: `${dims.width} / ${dims.height}` }
          : undefined
      }
      className={cn(
        fill ? "absolute inset-0 h-full w-full object-cover" : "h-auto w-full",
        className,
      )}
    />
  )
}

export default SanityVideo
