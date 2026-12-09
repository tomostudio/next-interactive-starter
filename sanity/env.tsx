/**
 * The only place that reads Sanity env vars. A missing or malformed project ID
 * / dataset stops the build with a message that says what to set and where,
 * instead of an obscure Sanity client error later on.
 */
const required = (name: string, value: string | undefined, pattern: RegExp) => {
  const v = value?.trim()
  if (!v) {
    throw new Error(
      `${name} is not set. Add it to .env.local (local) or to the hosting environment variables (AWS Amplify → App settings → Environment variables), then rebuild.`,
    )
  }
  if (!pattern.test(v)) {
    throw new Error(
      `${name} looks wrong ("${v}") — copy it from sanity.io/manage without quotes or spaces.`,
    )
  }
  return v
}

export const apiVersion =
  process.env.NEXT_PUBLIC_SANITY_API_VERSION || "2025-02-19"

// Referenced literally so Next can inline them into the client bundle.
export const projectId = required(
  "NEXT_PUBLIC_SANITY_PROJECT_ID",
  process.env.NEXT_PUBLIC_SANITY_PROJECT_ID,
  /^[a-zA-Z0-9-]+$/,
).toLowerCase()
export const dataset = required(
  "NEXT_PUBLIC_SANITY_DATASET",
  process.env.NEXT_PUBLIC_SANITY_DATASET,
  /^[a-z0-9][a-z0-9_-]*$/,
)

// Server-only. Never prefix with NEXT_PUBLIC_: it would be inlined into the
// client bundle and leak to every visitor.
export const token = process.env.SANITY_API_READ_TOKEN

// API CDN on; freshness comes from ISR `revalidate` + the /api/revalidate webhook.
export const useCdn = true
