import { sanityFetch } from "@/sanity/lib/fetch"
import type { METADATA_SETTINGS_QUERY_RESULT } from "@/sanity.types"
import {
  DEFAULT_TITLE,
  METADATA_SETTINGS_QUERY,
} from "@/utils/fetchMetadata/constants"
import { NO_CRAWL } from "@/utils/siteUrl"
import sitemap from "../sitemap"

export const revalidate = 3600

/**
 * /llms.txt (https://llmstxt.org) — a plain summary of the site for AI
 * assistants and answer engines: title, description, and every page from
 * the sitemap. Hidden on previews (NO_CRAWL), like robots.txt.
 */
export async function GET() {
  if (NO_CRAWL) return new Response("Not found", { status: 404 })
  const settings = await sanityFetch<METADATA_SETTINGS_QUERY_RESULT>({
    query: METADATA_SETTINGS_QUERY,
    failSoft: true,
    stega: false,
  })
  const title = settings?.webTitle || DEFAULT_TITLE
  const description = settings?.seo?.seo_description
  const pages = (await sitemap()).map((p) => `- [${p.url}](${p.url})`)
  const body = [
    `# ${title}`,
    description ? `\n> ${description}` : "",
    "\n## Pages\n",
    ...pages,
  ]
    .filter(Boolean)
    .join("\n")
  return new Response(`${body}\n`, {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  })
}
