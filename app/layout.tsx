import { GoogleAnalytics } from "@next/third-parties/google"
import type { Metadata, Viewport } from "next"
import { draftMode } from "next/headers"
import { stegaClean } from "next-sanity"
import type { ReactNode } from "react"
import { preconnect } from "react-dom"
import DraftModeBanner from "@/components/atoms/draft-mode-banner"
import JsonLd from "@/components/atoms/json-ld"
import TOMOStudioHead from "@/components/atoms/tomo-head"
import VisualEditing from "@/components/atoms/visual-editing"
import { fontVariables } from "@/styles/fonts"
import { GA_ID } from "@/utils/analytics"
import { DEFAULT_TITLE } from "@/utils/fetchMetadata/constants"
import fetchPageData from "@/utils/fetchPageData"
import { organization, website } from "@/utils/jsonLd"
import { NO_CRAWL, SITE_BASE_URL } from "@/utils/siteUrl"
import Wrapper from "./wrapper"
import "lenis/dist/lenis.css"
import "@/styles/main.scss"
import "@/styles/tailwind.css"

export const metadata: Metadata = {
  metadataBase: new URL(SITE_BASE_URL),
  ...(NO_CRAWL && { robots: { index: false, follow: false } }),
  other: {
    "msapplication-TileColor": "#ffffff",
    "msapplication-TileImage": "/ms-icon-144x144.png",
  },
}

export const viewport: Viewport = {
  themeColor: "#ffffff",
}

const APPLE_ICON_SIZES = [57, 60, 72, 76, 114, 120, 144, 152, 180]

const PNG_ICONS = [
  { size: 192, href: "/android-icon-192x192.png" },
  { size: 32, href: "/favicon-32x32.png" },
  { size: 96, href: "/favicon-96x96.png" },
  { size: 16, href: "/favicon-16x16.png" },
]

export default async function RootLayout({
  children,
}: {
  children: ReactNode
}) {
  const { settingAPI } = await fetchPageData()
  const { isEnabled: isDraftMode } = await draftMode()
  const siteName = stegaClean(settingAPI?.webTitle) || DEFAULT_TITLE
  // CMS images and videos come from Sanity's CDN — open the connection early
  // (the hero image is usually the LCP element).
  preconnect("https://cdn.sanity.io")

  return (
    <html lang="en" className={fontVariables || undefined}>
      <head>
        <link rel="icon" href="/favicon.ico" sizes="any" />
        {APPLE_ICON_SIZES.map((size) => (
          <link
            key={size}
            rel="apple-touch-icon"
            sizes={`${size}x${size}`}
            href={`/apple-icon-${size}x${size}.png`}
          />
        ))}
        {PNG_ICONS.map(({ size, href }) => (
          <link
            key={href}
            rel="icon"
            type="image/png"
            sizes={`${size}x${size}`}
            href={href}
          />
        ))}
        <TOMOStudioHead />
        <JsonLd
          data={[
            organization({
              name: siteName,
              logo: "/android-icon-192x192.png",
            }),
            website({ name: siteName }),
          ]}
        />
      </head>
      <body>
        <Wrapper settingAPI={settingAPI}>{children}</Wrapper>
        {isDraftMode && (
          <>
            <VisualEditing />
            <DraftModeBanner />
          </>
        )}
        {GA_ID && !NO_CRAWL && !isDraftMode && <GoogleAnalytics gaId={GA_ID} />}
      </body>
    </html>
  )
}
