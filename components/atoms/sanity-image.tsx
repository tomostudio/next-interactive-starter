"use client"

import Image, { type ImageLoader } from "next/image"
import { stegaClean } from "next-sanity"
import { urlForImage } from "@/sanity/lib/image"
import { cn } from "@/utils/cn"

/** WebP/AVIF quality from the Sanity CDN. Raise it if a project shows artifacts. */
const QUALITY = 80

type Crop = { top?: number; bottom?: number; left?: number; right?: number }
type Hotspot = { x?: number; y?: number }

/**
 * A Sanity image field as returned by GROQ. Query it with the asset
 * dereferenced so size + blur placeholder are known up front:
 *   image { ..., asset-> { _id, url, metadata { lqip, dimensions } } }
 */
export interface SanityImageValue {
  asset?: {
    _id?: string
    url?: string
    metadata?: {
      lqip?: string | null
      dimensions?: { width?: number; height?: number } | null
    } | null
  } | null
  alt?: string | null
  crop?: Crop | null
  hotspot?: Hotspot | null
}

interface SanityImageProps {
  image?: SanityImageValue | null
  /**
   * REQUIRED `sizes` — the width the image renders at, e.g.
   * "(min-width: 768px) 50vw, 100vw". A wrong default makes the browser fetch
   * a full-width file for a thumbnail.
   */
  sizes: string
  /** Overrides the CMS alt text; "" marks the image as decorative. */
  alt?: string
  /** Fill the nearest positioned parent instead of using the image's ratio. */
  fill?: boolean
  /** Above-the-fold / LCP images: load eagerly with high priority. */
  preload?: boolean
  className?: string
}

/** Sanity's CDN resizes each srcset width (Next's optimizer is skipped). */
const sanityLoader: ImageLoader = ({ src, width, quality }) => {
  const url = new URL(src)
  url.searchParams.set("w", String(width))
  url.searchParams.set("q", String(quality ?? QUALITY))
  url.searchParams.set("auto", "format")
  url.searchParams.set("fit", "max")
  return url.toString()
}

const kept = (start = 0, end = 0) => 1 - start - end

/**
 * The single way to render a CMS image: blur placeholder from the asset's
 * LQIP, no layout shift (size from metadata, minus the editor's crop), the
 * editor's hotspot kept in view with `object-cover`, and CDN resizing.
 */
const SanityImage = ({
  image,
  sizes,
  alt,
  fill = false,
  preload = false,
  className,
}: SanityImageProps) => {
  const asset = image?.asset
  const dims = asset?.metadata?.dimensions
  if (!asset?.url || !dims?.width || !dims.height) return null

  const crop = image?.crop ?? {}
  const width = Math.round(dims.width * kept(crop.left, crop.right))
  const height = Math.round(dims.height * kept(crop.top, crop.bottom))
  const hotspot = image?.hotspot
  const objectPosition =
    hotspot?.x !== undefined && hotspot.y !== undefined
      ? `${(((hotspot.x - (crop.left ?? 0)) / kept(crop.left, crop.right)) * 100).toFixed(2)}% ${(((hotspot.y - (crop.top ?? 0)) / kept(crop.top, crop.bottom)) * 100).toFixed(2)}%`
      : undefined
  // Crop is applied by the image URL builder (rect), when the asset id is known.
  const src = asset._id ? urlForImage(image as never).url() : asset.url
  const lqip = asset.metadata?.lqip ?? undefined

  return (
    <Image
      src={src}
      loader={sanityLoader}
      alt={stegaClean(alt ?? image?.alt ?? "")}
      sizes={sizes}
      preload={preload}
      placeholder={lqip ? "blur" : "empty"}
      blurDataURL={lqip}
      style={objectPosition ? { objectPosition } : undefined}
      className={cn(fill && "object-cover", className)}
      {...(fill ? { fill: true } : { width, height })}
    />
  )
}

export default SanityImage
