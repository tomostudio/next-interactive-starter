import { draftMode } from "next/headers"
import { type NextRequest, NextResponse } from "next/server"

/**
 * Leaves draft mode (back to published content), e.g.
 * /api/draft-mode/disable?redirect=/about. Only same-site paths are followed.
 */
export async function GET(request: NextRequest) {
  ;(await draftMode()).disable()
  const target = request.nextUrl.searchParams.get("redirect") ?? "/"
  const safe = /^\/(?![/\\])/.test(target) ? target : "/"
  return NextResponse.redirect(new URL(safe, request.url))
}
