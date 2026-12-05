"use client"

import "@/styles/main.scss"
import "@/styles/tailwind.css"

/**
 * Replaces the whole root layout when it crashes, so it renders its own
 * <html>/<body> and depends on nothing that might be what crashed (wrapper,
 * header, Sanity data). Page-level errors use app/error.tsx instead.
 */
export default function GlobalError({
  reset,
}: {
  error: Error & { digest?: string }
  reset: () => void
}) {
  return (
    <html lang="en">
      <body>
        <main className="flex min-h-screen flex-col items-start justify-center gap-4 px-[15px] md:px-6">
          <span className="text-6xl">Oops</span>
          <p>Something went wrong. Please try again.</p>
          <div className="flex gap-4">
            <button
              type="button"
              onClick={reset}
              className="underline underline-offset-2"
            >
              Try again
            </button>
            <a href="/" className="underline underline-offset-2">
              Back to home
            </a>
          </div>
        </main>
      </body>
    </html>
  )
}
