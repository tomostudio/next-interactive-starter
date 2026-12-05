# Project Name

This project follows the **TOMO stack** (Next.js App Router + Sanity + Tailwind v4 + Biome). The full
conventions live in the studio's global `tomo-stack.md` rules; this file only records **deviations** from
them and what is specific to this project.

## Template rules (required)

- GROQ queries always use `defineQuery(...)` in `queries.ts`. After changing a schema or query, run `yarn typegen` and commit `sanity.types.ts` + `sanity/schema.json` (CI fails when they are out of sync). Use the `<QUERY_NAME>_RESULT` types from `@/sanity.types` instead of hand-writing data shapes.
- CMS data only goes through `fetchPageData` / `sanityFetch` (`sanity/lib/fetch.ts`), which handles cache tags and draft mode. Never call `client.fetch` directly.
- Draft mode embeds invisible markers (stega) in CMS strings. Strings used for LOGIC (class names, URLs, comparisons, keys) must go through `stegaClean(...)` from `next-sanity`; metadata already uses `stega: false`.
- New page or document type → add it to `presentationTool` (`sanity.config.tsx`: `mainDocuments` + `locations`), `app/sitemap.ts`, and `PAGES` in `e2e/smoke.spec.ts`.
- The React Compiler is on — don't add `useMemo`/`useCallback`/`memo` just for performance.
- Interactions (GSAP, Lenis, Motion, Sass) are a studio PREFERENCE, not a requirement — use only what the project needs, and remove the rest as described under "Interactions (optional)" in the README. When used: always import GSAP / ScrollTrigger / useGSAP from `@/utils/gsap` (plugins are registered there) and run them inside `useGSAP(() => …, { scope })` so they are cleaned up on navigation; wrap animations in `gsap.matchMedia("(prefers-reduced-motion: no-preference)")`. Smooth scroll is the global Lenis instance (`components/organisms/smooth-scroll.tsx`) — never create another Lenis/Locomotive instance; use `useLenis()` from `lenis/react` for scrollTo and events. Motion: `LazyMotion` + `m` for simple reveals. Examples: `app/examples/scroll/`.

## Deviations from the TOMO stack

_None yet._

## Project notes

- Created from the `tomostudio/next-interactive-starter` template.
