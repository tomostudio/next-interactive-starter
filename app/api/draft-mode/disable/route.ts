import { draftMode } from "next/headers"
import { type NextRequest, NextResponse } from "next/server"

/**
 * Leaves draft mode (back to published content), e.g.
 * /api/draft-mode/disable?redirect=/about. Only same-site paths are followed.
 * The Location header is RELATIVE: behind a proxy (AWS Amplify / CloudFront)
 * `request.url` is the internal http://localhost:3000, so an absolute URL
 * built from it sends the visitor there.
 */
export async function GET(request: NextRequest) {
  ;(await draftMode()).disable()
  const target = request.nextUrl.searchParams.get("redirect") ?? "/"
  const safe = /^\/(?![/\\])/.test(target) ? target : "/"
  return new NextResponse(null, { status: 307, headers: { Location: safe } })
}
