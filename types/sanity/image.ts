export interface SanityImageAsset {
  _ref?: string
  url?: string
  metadata?: {
    dimensions?: {
      width?: number
      height?: number
      aspectRatio?: number
    }
  }
}

export interface SanityImage {
  asset?: SanityImageAsset
  alt?: string
}
