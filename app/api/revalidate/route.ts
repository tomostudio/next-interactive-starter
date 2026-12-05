import { timingSafeEqual } from "node:crypto"
import { revalidateTag } from "next/cache"
import { type NextRequest, NextResponse } from "next/server"

/**
 * Sanity publish webhook → on-demand revalidation by cache tag.
 *
 * Set up in https://www.sanity.io/manage (project → API → Webhooks):
 *   - URL:        https://<your-domain>/api/revalidate?secret=<SANITY_REVALIDATE_SECRET>
 *   - Trigger:    Create / Update / Delete
 *   - Projection: {_type}
 *
 * Refreshes queries filtering on the published `_type` plus every query that
 * follows references (see `queryTags` in sanity/lib/fetch). A body without
 * `_type` refreshes everything. ISR `revalidate` stays as a safety net.
 */
export async function POST(request: NextRequest) {
  const expected = process.env.SANITY_REVALIDATE_SECRET
  if (!expected) {
    return NextResponse.json(
      { message: "Revalidation secret is not configured" },
      { status: 500 },
    )
  }

  const secret =
    request.nextUrl.searchParams.get("secret") ||
    request.headers.get("x-revalidate-secret") ||
    ""
  const a = Buffer.from(secret)
  const b = Buffer.from(expected)
  if (a.length !== b.length || !timingSafeEqual(a, b)) {
    return NextResponse.json({ message: "Invalid secret" }, { status: 401 })
  }

  const body = (await request.json().catch(() => null)) as {
    _type?: unknown
  } | null
  const type = typeof body?._type === "string" ? body._type : null
  const tags = type ? [`sanity:type:${type}`, "sanity:refs"] : ["sanity"]
  // `expire: 0` = next request gets fresh content (not stale-while-revalidate).
  for (const tag of tags) revalidateTag(tag, { expire: 0 })

  return NextResponse.json({ revalidated: tags, now: Date.now() })
}
