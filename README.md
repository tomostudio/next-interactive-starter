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

- [ ] Create a Sanity project (`npx sanity init --env`, or at sanity.io/manage), then fill in `.env.local` — the build stops with a clear message while `NEXT_PUBLIC_SANITY_PROJECT_ID` / `NEXT_PUBLIC_SANITY_DATASET` are missing
- [ ] Add `http://localhost:3000` and the production domain to the Sanity CORS origins (with credentials)
- [ ] Fill in **Settings → General** (website title, menu, default SEO) and **Settings → Footer** in the Studio
- [ ] Replace the icons in `public/` (favicon, apple-icon, android-icon, ms-icon) with the project logo
- [ ] Add the project fonts (.woff2) to `styles/fonts/` and register them with `next/font/local` in `styles/fonts.ts`; map them to font families and design tokens in `styles/tailwind.css`
- [ ] Add a Sanity webhook → `https://<domain>/api/revalidate?secret=<SANITY_REVALIDATE_SECRET>` (trigger Create/Update/Delete, **projection `{_type}`** so only the affected pages are refreshed)
- [ ] Set `SANITY_API_READ_TOKEN` (a **Viewer** token, server-only) in `.env.local` and the deploy environment — used by Visual Editing (the **Presentation** tab in the Studio)
- [ ] AWS Amplify: keep cookies in the cache key (App settings → Cache → "Amplify managed", API `cacheConfig.type = AMPLIFY_MANAGED`). With "no cookies" the CDN ignores the draft-mode cookie, so the Presentation preview keeps showing the cached published page
- [ ] Add every new page to `utils/routes.ts` (`PAGE_ROUTES`, or `ROUTES_BY_TYPE` for detail pages — feeds the sitemap and the CMS link field), `presentationTool` (`sanity.config.tsx`) and `e2e/smoke.spec.ts`; add `<JsonLd />` (breadcrumb / article / product) to detail pages
- [ ] Set `NEXT_PUBLIC_SITE_URL` in the deploy environment
- [ ] Set `ERROR_WEBHOOK_URL` in the deploy environment to the project channel's Discord webhook (Edit Channel → Integrations → Webhooks) so production server errors are reported there
- [ ] Optional: set `NEXT_PUBLIC_GA_ID` (Google Analytics 4) — no analytics script loads while it's empty or on previews
- [ ] Embedding a third-party script, iframe, font or API (Meta Pixel, Hotjar, maps…)? Add its host to `CSP` in `next.config.ts`
- [ ] Delete `app/examples/` (animation examples) once you have copied the patterns you need
- [ ] Not using smooth scroll / GSAP? Remove them — see [Interactions (optional)](#interactions-optional)

## Scripts

| Script                      | What it does                                                                                                                                                                     |
| --------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `yarn dev`                  | Development server                                                                                                                                                               |
| `yarn build` / `yarn start` | Production build & server                                                                                                                                                        |
| `yarn lint`                 | `biome check .` (format + lint + import sorting)                                                                                                                                 |
| `yarn check:write`          | Auto-fix Biome findings                                                                                                                                                          |
| `yarn format`               | Format only (`biome format --write .`)                                                                                                                                           |
| `yarn typecheck`            | `next typegen && tsc --noEmit` (route types for `typedRoutes`, then TypeScript)                                                                                                  |
| `yarn knip`                 | Unused files, dependencies and unlisted packages (Knip). Unused exports are not flagged — the template ships helpers meant for later use                                         |
| `yarn typegen`              | Schema + GROQ queries → types in `sanity.types.ts` (run after changing a schema or query)                                                                                        |
| `yarn test:e2e`             | Playwright + axe: pages load with no console errors or serious accessibility issues (`E2E_BASE_URL=…`, defaults to localhost:3000; first run: `npx playwright install chromium`) |

The pre-commit hook (husky + lint-staged) runs `biome check --write` on staged files.
CI (`.github/workflows/ci.yml`) runs on every push/PR: `biome ci`, a check that `sanity.types.ts` is up to date, `typecheck` and `knip`.

## Built-in features

- **React Compiler** (`reactCompiler: true`) — automatic memoization, no manual `useMemo`/`useCallback`.
- **Sanity TypeGen** — queries are written with `defineQuery`; their result types (`<QUERY_NAME>_RESULT`) are imported from `@/sanity.types`.
- **Visual Editing** — the Presentation tab in `/admin` shows drafts on the site with click-to-edit. Regular visitors only ever see published content. A preview opened outside the Studio shows a "Draft preview · Exit" bar, so nobody mistakes unpublished changes for the live site.
- **Tag-based revalidation** — every query is tagged by its `_type`; the webhook refreshes only the pages that use the changed document (ISR `revalidate` stays as a safety net).
- **`/llms.txt`** — a plain summary of the site for AI assistants (hidden on previews, like robots.txt).
- **`SanityImage`** (`components/atoms/sanity-image.tsx`) — the only way to render CMS images: blur placeholder from Sanity's LQIP, no layout shift (size from the asset metadata minus the editor's crop), the editor's hotspot kept in view, resizing on Sanity's CDN, required `sizes`, `preload` for the LCP image. Query images as `image { ..., asset-> { _id, url, metadata { lqip, dimensions } } }`.
- **`SanityVideo`** (`components/atoms/sanity-video.tsx`) + `createVideoField` — video uploaded to Sanity with a poster. Background mode (default): muted, looping, `playsInline` (needed for autoplay on iPhone), plays only while on screen, poster only for _prefers-reduced-motion_; `mode="player"` shows native controls. Query as `video { file { asset-> { url } }, poster { ..., asset-> { _id, url, metadata { lqip, dimensions } } } }`.
- **`Link`** (`components/atoms/link.tsx`) — external URLs open in a new tab with `rel="noopener noreferrer"`, `mailto:`/`tel:` stay plain, internal links get `aria-current="page"` when active.
- **CMS link field** — `createLinkField` (buttons / CTAs) and `linkArrayMember` (menus, e.g. General Settings → Menu) in `sanity/schemas/shared/fields.ts`: a page picked from the CMS (no mistyped URLs, follows slug changes), an external URL, an email or a phone number. Render with `CmsLink` (`components/atoms/cms-link.tsx`); query as `link { ..., internal-> { _type, "slug": slug.current } }`. Which documents a link can point to, and their URLs, come from `utils/routes.ts`.
- **Security headers** — Content-Security-Policy (site only, not the Studio), HSTS, `X-Frame-Options`, `Referrer-Policy`, `Permissions-Policy`, no `X-Powered-By` (`next.config.ts`).
- **Accessibility** — "Skip to content" link (first Tab), `<main id="main">`, visible `:focus-visible` outlines.
- **`typedRoutes`** — internal `href`s are type-checked against the app's routes (`yarn typecheck` runs `next typegen` first).
- **Error pages** — `app/error.tsx` (a page fails) and `app/global-error.tsx` (the root layout fails).
- **Web app manifest** — `app/manifest.ts`, named after General Settings → Website Title.
- **Google Analytics 4** (optional) — `@next/third-parties`, only when `NEXT_PUBLIC_GA_ID` is set, never on previews or in draft mode.
- **Media library in the Studio** — `sanity-plugin-media`: browse, tag, search and replace assets.
- **Fonts through `next/font/local`** (`styles/fonts.ts`, files in `styles/fonts/`) — self-hosted, preloaded, with a size-adjusted fallback so text doesn't jump while the font loads.
- **`RichText`** (`components/molecules/rich-text.tsx`) — the only way to render Sanity rich text: link / email / phone annotations become real links through `Link`, images go through `SanityImage`.
- **Sitemap from the CMS** — `app/sitemap.ts` lists the pages in `PAGE_ROUTES` plus every published document of the types in `ROUTES_BY_TYPE` (`utils/routes.ts`), with `lastModified` from Sanity.
- **Faster images** — the root layout preconnects to `cdn.sanity.io`, so the hero image (usually the LCP element) starts loading sooner.
- **Structured data** — `<JsonLd />` + builders in `utils/jsonLd` (organization, website, breadcrumb, article, product). The root layout outputs Organization + WebSite.
- **Error reports to Discord** — `instrumentation.ts` (`onRequestError`) posts production server errors (route, message with secrets redacted, digest) to `ERROR_WEBHOOK_URL`; the same error is sent at most once per 10 minutes.
- **Protected singletons in the Studio** — Home, General Settings and Footer can't be created again, duplicated, unpublished or deleted (`singletonTypes` in `sanity/deskStructure/constants.ts`).
- **SEO guidance in the Studio** — the description field warns below 50 or above 160 characters.
- **Dependabot** — one grouped weekly PR for minor/patch updates, majors as separate PRs (`.github/dependabot.yml`).
- **Knip** (`knip.json`) — CI fails on unused files and dependencies, so leftovers from removed features don't pile up.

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
├── manifest.ts · global-error.tsx
├── examples/scroll/      # GSAP + Lenis + Motion examples (delete in client projects)
├── robots.ts · sitemap.ts · not-found.tsx · error.tsx
components/               # atoms / molecules / organisms (HOC) / templates
context/ hooks/ types/ styles/
utils/                    # routes.ts (page ↔ URL map) · linkHref · fetchPageData · fetchMetadata · jsonLd · cn …
sanity/                   # env · lib · schemas (pages, list, settings, block, shared) · deskStructure · schema.json (typegen output)
sanity.types.ts           # generated by `yarn typegen` — do not edit by hand
instrumentation.ts        # production server errors → Discord (ERROR_WEBHOOK_URL)
e2e/ · playwright.config.ts
knip.json · biome.json
.github/workflows/ci.yml · .github/dependabot.yml
```
