import { NextStudio } from "next-sanity/studio"
import config from "@/sanity.config"

export const dynamic = "force-static"
// Static shell; Studio loads content client-side.
export const revalidate = false

export { metadata, viewport } from "next-sanity/studio"

export default function StudioPage() {
  return <NextStudio config={config} />
}
