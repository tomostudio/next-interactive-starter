import type { Instrumentation } from "next"

/**
 * Production server errors → a Discord channel (usually the project channel),
 * so the team sees a failing page before the client does. Set
 * ERROR_WEBHOOK_URL to a Discord webhook URL (channel → Edit Channel →
 * Integrations → Webhooks → New Webhook → Copy URL). Empty = off; never runs
 * in development. Reporting never fails the request.
 */
const WEBHOOK = process.env.ERROR_WEBHOOK_URL
const SITE = (process.env.NEXT_PUBLIC_SITE_URL || "").replace(
  /^https?:\/\//,
  "",
)
const PREVIEW = process.env.NEXT_PUBLIC_PREVIEW_NO_CRAWL === "true"

/** The same error on the same route is reported at most once per window. */
const WINDOW_MS = 10 * 60_000
const recent = new Map<string, number>()

/** Strips anything that looks like a credential before it leaves the server. */
const redact = (text: string) =>
  text
    .replace(
      /(token|secret|password|passwd|authorization|api[_-]?key)(["'\s:=]+)[^\s"'&,]+/gi,
      "$1$2[redacted]",
    )
    .replace(
      /\b(sk[A-Za-z0-9]{40,}|ghp_[A-Za-z0-9]{20,}|github_pat_[A-Za-z0-9_]{20,})\b/g,
      "[redacted]",
    )

export const onRequestError: Instrumentation.onRequestError = async (
  error,
  request,
  context,
) => {
  if (!WEBHOOK || process.env.NODE_ENV !== "production") return
  const err = error instanceof Error ? error : new Error(String(error))
  const digest = (err as { digest?: string }).digest
  const now = Date.now()
  const key = `${context.routePath}|${err.message}`
  if ((recent.get(key) ?? 0) > now - WINDOW_MS) return
  recent.set(key, now)
  if (recent.size > 200)
    for (const [k, at] of recent) if (at < now - WINDOW_MS) recent.delete(k)

  // Query strings can carry secrets (webhook/preview secrets) — path only.
  const path = request.path.split("?")[0]
  const content = [
    `🚨 **Server error**${SITE ? ` · ${SITE}` : ""}${PREVIEW ? " (preview)" : ""}`,
    `\`${request.method} ${path}\` · route \`${context.routePath}\` (${context.routeType}${context.renderSource ? `, ${context.renderSource}` : ""})`,
    "```",
    redact(`${err.name}: ${err.message}`).slice(0, 900),
    "```",
    digest ? `digest \`${digest}\` — search it in the hosting logs` : "",
  ]
    .filter(Boolean)
    .join("\n")
    .slice(0, 1900)

  try {
    await fetch(WEBHOOK, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ content, allowed_mentions: { parse: [] } }),
      signal: AbortSignal.timeout(3000),
    })
  } catch {
    // Reporting is best effort.
  }
}
