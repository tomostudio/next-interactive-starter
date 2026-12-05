import type { NextConfig } from "next"

const isDev = process.env.NODE_ENV !== "production"

/**
 * Content-Security-Policy for the site (not the Studio at /admin, which needs
 * its own rules). Static pages can't carry per-request nonces, so inline
 * scripts are allowed; everything else is limited to the hosts below.
 * ADD THE HOST HERE when a project embeds a third-party script, iframe, font
 * or API (Meta Pixel, Hotjar, Shopify, maps…) — a blocked request shows up as
 * a CSP error in the browser console (and in the bot's /qa report).
 */
const CSP = {
  "default-src": ["'self'"],
  "script-src": [
    "'self'",
    "'unsafe-inline'",
    ...(isDev ? ["'unsafe-eval'"] : []),
    "https://www.googletagmanager.com",
  ],
  "style-src": ["'self'", "'unsafe-inline'"],
  "img-src": [
    "'self'",
    "data:",
    "blob:",
    "https://cdn.sanity.io",
    "https://*.google-analytics.com",
    "https://*.googletagmanager.com",
  ],
  "font-src": ["'self'", "data:"],
  "media-src": ["'self'", "https://cdn.sanity.io"],
  "connect-src": [
    "'self'",
    "https://*.sanity.io",
    "wss://*.sanity.io",
    "https://*.google-analytics.com",
    "https://*.analytics.google.com",
    "https://*.googletagmanager.com",
  ],
  "frame-src": [
    "'self'",
    "https://www.youtube.com",
    "https://www.youtube-nocookie.com",
    "https://player.vimeo.com",
  ],
  // The Studio's Presentation tool previews the site in an iframe on the same origin.
  "frame-ancestors": ["'self'"],
  "object-src": ["'none'"],
  "base-uri": ["'self'"],
  "form-action": ["'self'"],
}

const securityHeaders = [
  {
    key: "Strict-Transport-Security",
    value: "max-age=63072000; includeSubDomains; preload",
  },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "SAMEORIGIN" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  {
    key: "Permissions-Policy",
    value: "camera=(), microphone=(), geolocation=(), browsing-topics=()",
  },
]

const nextConfig: NextConfig = {
  // Automatic memoization (React Compiler, stable in Next 16) — no manual
  // useMemo/useCallback needed. Needs `babel-plugin-react-compiler`.
  reactCompiler: true,
  // Internal hrefs are type-checked against the app's routes.
  typedRoutes: true,
  poweredByHeader: false,
  images: {
    // CMS images go through components/atoms/sanity-image (Sanity CDN loader).
    remotePatterns: [{ protocol: "https", hostname: "cdn.sanity.io" }],
  },
  headers: async () => [
    { source: "/:path*", headers: securityHeaders },
    {
      source: "/((?!admin).*)",
      headers: [
        {
          key: "Content-Security-Policy",
          value: Object.entries(CSP)
            .map(([k, v]) => `${k} ${v.join(" ")}`)
            .join("; "),
        },
      ],
    },
  ],
}

export default nextConfig
