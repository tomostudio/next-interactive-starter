import { defineEnableDraftMode } from "next-sanity/draft-mode"
import { token } from "@/sanity/env"
import { client } from "@/sanity/lib/client"

/**
 * Entered by the Presentation tool in /admin (`previewMode.enable` in
 * sanity.config.tsx). Validates the Studio's secret with the server-only
 * SANITY_API_READ_TOKEN (Viewer role), then sets the draft-mode cookie.
 */
const enable = token
  ? defineEnableDraftMode({
      client: client.withConfig({ token, useCdn: false }),
    })
  : null

export async function GET(request: Request) {
  if (!enable) {
    return new Response(
      "Visual Editing needs SANITY_API_READ_TOKEN (a Viewer token) on the server.",
      { status: 500 },
    )
  }
  return enable.GET(request)
}
