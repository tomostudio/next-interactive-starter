import { urlForImage } from "@/sanity/lib/image"
import type { SanityImage } from "@/types"
import { SOCIAL_IMAGE } from "./constants"

export const socialImageUrl = (image?: SanityImage) =>
  image?.asset
    ? urlForImage({ ...image, asset: image.asset })
        .format("jpg")
        .quality(80)
        .width(SOCIAL_IMAGE.width)
        .url()
    : undefined
