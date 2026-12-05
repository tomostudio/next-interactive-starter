# Project Name

The **Project Name** website, built by [TOMO Studio](https://tomostudio.id) on the TOMO stack:
Next.js App Router + Sanity + Tailwind CSS v4 + Biome, with an optional GSAP + Lenis + Motion + Sass interaction layer
(template: `tomostudio/next-interactive-starter`).

## Getting started

```bash
nvm use
yarn install
cp .env.example .env.local   # fill in the Sanity project ID, dataset and tokens
yarn dev
```

- Website: http://localhost:3000
- Sanity Studio: http://localhost:3000/admin

## New project checklist

- [ ] Create a Sanity project (`npx sanity init --env`, or at sanity.io/manage), then fill in `.env.local`
- [ ] Add `http://localhost:3000` and the production domain to the Sanity CORS origins (with credentials)
- [ ] Fill in **Settings → General** and **Settings → Footer** in the Studio
- [ ] Replace the icons in `public/` (favicon, apple-icon, android-icon, ms-icon) with the project logo
- [ ] Register fonts in `styles/_fonts.scss` and design tokens in `styles/tailwind.css`
- [ ] Add a Sanity webhook → `https://<domain>/api/revalidate?secret=<SANITY_REVALIDATE_SECRET>` (trigger Create/Update/Delete, **projection `{_type}`** so only the affected pages are refreshed)
- [ ] Set `SANITY_API_READ_TOKEN` (a **Viewer** token, server-only) in `.env.local` and the deploy environment — used by Visual Editing (the **Presentation** tab in the Studio)
- [ ] Add every new page route to `presentationTool` (`sanity.config.tsx`), `app/sitemap.ts` and `e2e/smoke.spec.ts`
- [ ] Set `NEXT_PUBLIC_SITE_URL` in the deploy environment
- [ ] Delete `app/examples/` (animation examples) once you have copied the patterns you need
- [ ] Not using smooth scroll / GSAP? Remove them — see [Interactions (optional)](#interactions-optional)

## Scripts

| Script                      | What it does                                                                                                                                                                     |
| --------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `yarn dev`                  | Development server                                                                                                                                                               |
| `yarn build` / `yarn start` | Production build & server                                                                                                                                                        |
| `yarn lint`                 | `biome check .` (format + lint + import sorting)                                                                                                                                 |
| `yarn check:write`          | Auto-fix Biome findings                                                                                                                                                          |
| `yarn typecheck`            | `tsc --noEmit`                                                                                                                                                                   |
| `yarn typegen`              | Schema + GROQ queries → types in `sanity.types.ts` (run after changing a schema or query)                                                                                        |
| `yarn test:e2e`             | Playwright + axe: pages load with no console errors or serious accessibility issues (`E2E_BASE_URL=…`, defaults to localhost:3000; first run: `npx playwright install chromium`) |

The pre-commit hook (husky + lint-staged) runs `biome check --write` on staged files.
CI (`.github/workflows/ci.yml`) runs on every push/PR: `biome ci`, a check that `sanity.types.ts` is up to date, and `typecheck`.

## Built-in features

- **React Compiler** (`reactCompiler: true`) — automatic memoization, no manual `useMemo`/`useCallback`.
- **Sanity TypeGen** — queries are written with `defineQuery`; their result types (`<QUERY_NAME>_RESULT`) are imported from `@/sanity.types`.
- **Visual Editing** — the Presentation tab in `/admin` shows drafts on the site with click-to-edit. Regular visitors only ever see published content.
- **Tag-based revalidation** — every query is tagged by its `_type`; the webhook refreshes only the pages that use the changed document (ISR `revalidate` stays as a safety net).
- **`/llms.txt`** — a plain summary of the site for AI assistants (hidden on previews, like robots.txt).

## Interactions (optional)

A studio preference for sites that need motion and scroll effects — **not a requirement**. Use only what the project needs.

| Package                    | Used for                                                                                                                                    | Where                                                                   |
| -------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------- |
| **Lenis**                  | Smooth scrolling across the site (native scroll, so sticky and anchors keep working); turned off automatically for _prefers-reduced-motion_ | `components/organisms/smooth-scroll.tsx` (mounted in `app/wrapper.tsx`) |
| **GSAP + ScrollTrigger**   | Scroll-driven animation (reveal, scrub, pin, parallax), sharing one loop with Lenis via `gsap.ticker`                                       | import from `@/utils/gsap`, use the `useGSAP` hook                      |
| **Motion** (Framer Motion) | Page transitions (`AnimatePresence`), simple reveals (`whileInView`), gestures                                                              | `motion/react`, `LazyMotion` + `m`                                      |
| **Sass**                   | Global or one-off styles (`styles/*.scss`) alongside Tailwind                                                                               | `styles/main.scss`                                                      |

Full example (GSAP reveal, scrubbed parallax, `whileInView`): `/examples/scroll` — `app/examples/scroll/index.tsx`.

**Removing smooth scroll / GSAP** — all of the interaction code lives in a few files:

1. `app/wrapper.tsx`: remove `<SmoothScroll>` (keep its children) and its import
2. `app/layout.tsx`: remove `import "lenis/dist/lenis.css"`
3. Delete `components/organisms/smooth-scroll.tsx`, `utils/gsap.ts` and `app/examples/`
4. `yarn remove lenis gsap @gsap/react`

Motion stays for page transitions; Sass stays for `styles/*.scss`.

## Structure

Follows the TOMO stack conventions — see `CLAUDE.md`.

```
app/
├── layout.tsx            # RootLayout: head, icons, JSON-LD, <TOMOStudioHead/>, <Wrapper>
├── wrapper.tsx           # Client shell: Header + ContextWrapper + SmoothScroll + PageAnimatePresence
├── (home)/               # page.tsx (data + metadata + revalidate) · index.tsx (UI) · queries.ts · types.ts
├── admin/[[...index]]/   # Sanity Studio
├── api/revalidate/       # Sanity webhook → tag-based revalidation
├── api/draft-mode/       # enable (Presentation tool) · disable
├── llms.txt/             # /llms.txt
├── examples/scroll/      # GSAP + Lenis + Motion examples (delete in client projects)
├── robots.ts · sitemap.ts · not-found.tsx · error.tsx
components/               # atoms / molecules / organisms (HOC) / templates
context/ hooks/ types/ utils/ styles/
sanity/                   # env · lib · schemas (pages, list, settings, block, shared) · deskStructure · schema.json (typegen output)
sanity.types.ts           # generated by `yarn typegen` — do not edit by hand
e2e/ · playwright.config.ts
.github/workflows/ci.yml
```
