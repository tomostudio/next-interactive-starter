# Project Name

Website **Project Name** — dibangun oleh [TOMO Studio](https://tomostudio.id) dengan TOMO stack:
Next.js App Router + Sanity + Tailwind CSS v4 + Biome, dengan lapisan interaksi GSAP + Lenis + Motion + Sass
(template: `tomostudio/next-interactive-starter`).

## Mulai

```bash
nvm use
yarn install
cp .env.example .env.local   # isi Sanity project ID, dataset, token
yarn dev
```

- Website: http://localhost:3000
- Sanity Studio: http://localhost:3000/admin

## Checklist project baru

- [ ] Buat project Sanity (`npx sanity init --env`, atau via sanity.io/manage), lalu isi `.env.local`
- [ ] Tambahkan `http://localhost:3000` dan domain production ke CORS origins Sanity (with credentials)
- [ ] Isi **Settings → General** dan **Settings → Footer** di Studio
- [ ] Ganti ikon di `public/` (favicon, apple-icon, android-icon, ms-icon) dengan logo project
- [ ] Daftarkan font di `styles/_fonts.scss` dan token desain di `styles/tailwind.css`
- [ ] Set webhook Sanity → `https://<domain>/api/revalidate?secret=<SANITY_REVALIDATE_SECRET>` (trigger Create/Update/Delete, **projection `{_type}`** supaya hanya halaman terkait yang diperbarui)
- [ ] Isi `SANITY_API_READ_TOKEN` (token **Viewer**, server-only) di `.env.local` & environment deploy — dipakai Visual Editing (tab **Presentation** di Studio)
- [ ] Tambahkan route halaman baru ke `presentationTool` (`sanity.config.tsx`), `app/sitemap.ts`, dan `e2e/smoke.spec.ts`
- [ ] Set `NEXT_PUBLIC_SITE_URL` di environment deploy
- [ ] Hapus `app/examples/` (contoh animasi) setelah pola yang dibutuhkan disalin

## Scripts

| Script                      | Fungsi                                                                                                                                                                 |
| --------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `yarn dev`                  | Development server                                                                                                                                                     |
| `yarn build` / `yarn start` | Build & jalankan production                                                                                                                                            |
| `yarn lint`                 | `biome check .` (format + lint + import sorting)                                                                                                                       |
| `yarn check:write`          | Perbaiki otomatis temuan Biome                                                                                                                                         |
| `yarn typecheck`            | `tsc --noEmit`                                                                                                                                                         |
| `yarn typegen`              | Schema + query GROQ → tipe di `sanity.types.ts` (jalankan setelah mengubah schema/query)                                                                               |
| `yarn test:e2e`             | Playwright + axe: halaman terbuka, tanpa error konsol & masalah a11y serius (`E2E_BASE_URL=…`, default localhost:3000; pertama kali `npx playwright install chromium`) |

Pre-commit (husky + lint-staged) menjalankan `biome check --write` pada file yang di-stage.
CI (`.github/workflows/ci.yml`) di setiap push/PR: `biome ci`, cek `sanity.types.ts` sudah terbaru, `typecheck`.

## Fitur bawaan

- **React Compiler** (`reactCompiler: true`) — memoisasi otomatis, tanpa `useMemo`/`useCallback` manual.
- **Sanity TypeGen** — query ditulis dengan `defineQuery`, tipe hasilnya (`<NAMA_QUERY>_RESULT`) diimpor dari `@/sanity.types`.
- **Visual Editing** — tab Presentation di `/admin`: draft tampil di situs + klik teks untuk edit. Pengunjung biasa tetap hanya melihat konten published.
- **Revalidasi per tag** — setiap query diberi tag `_type`-nya; webhook hanya memperbarui halaman yang memakai dokumen yang berubah (ISR `revalidate` tetap jadi cadangan).
- **`/llms.txt`** — ringkasan situs untuk AI assistant (disembunyikan di preview, seperti robots.txt).

## Interaksi

| Paket                      | Dipakai untuk                                                                                                               | Letak                                                                    |
| -------------------------- | --------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------ |
| **Lenis**                  | Smooth scroll di seluruh halaman (native scroll, sticky & anchor tetap jalan); mati otomatis untuk _prefers-reduced-motion_ | `components/organisms/smooth-scroll.tsx` (dipasang di `app/wrapper.tsx`) |
| **GSAP + ScrollTrigger**   | Animasi berbasis scroll (reveal, scrub, pin, parallax); satu loop dengan Lenis lewat `gsap.ticker`                          | import dari `@/utils/gsap`, pakai hook `useGSAP`                         |
| **Motion** (Framer Motion) | Transisi halaman (`AnimatePresence`), reveal sederhana (`whileInView`), gesture                                             | `motion/react`, `LazyMotion` + `m`                                       |
| **Sass**                   | Style global/khusus (`styles/*.scss`) di samping Tailwind                                                                   | `styles/main.scss`                                                       |

Contoh lengkap (reveal GSAP, parallax scrub, whileInView): `/examples/scroll` — `app/examples/scroll/index.tsx`.

## Struktur

Mengikuti standar TOMO stack — lihat `CLAUDE.md`.

```
app/
├── layout.tsx            # RootLayout: head, ikon, JSON-LD, <TOMOStudioHead/>, <Wrapper>
├── wrapper.tsx           # Client shell: Header + ContextWrapper + PageAnimatePresence
├── (home)/               # page.tsx (data + metadata + revalidate) · index.tsx (UI) · queries.ts · types.ts
├── admin/[[...index]]/   # Sanity Studio
├── api/revalidate/       # Webhook Sanity → revalidasi per tag
├── api/draft-mode/       # enable (Presentation tool) · disable
├── llms.txt/             # /llms.txt
├── examples/scroll/      # contoh GSAP + Lenis + Motion (hapus di project klien)
├── robots.ts · sitemap.ts · not-found.tsx · error.tsx
components/               # atoms / molecules / organisms (HOC) / templates
context/ hooks/ types/ utils/ styles/
sanity/                   # env · lib · schemas (pages, list, settings, block, shared) · deskStructure · schema.json (hasil typegen)
sanity.types.ts           # hasil `yarn typegen` — jangan diedit manual
e2e/ · playwright.config.ts
.github/workflows/ci.yml
```
