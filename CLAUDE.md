# Project Name

Project ini mengikuti **TOMO stack** (Next.js App Router + Sanity + Tailwind v4 + Biome) —
standar lengkapnya ada di aturan global `tomo-stack.md`. File ini hanya mencatat **deviasi**
dari standar tersebut dan hal penting khusus project ini.

## Aturan template (wajib)

- Query GROQ selalu `defineQuery(...)` di `queries.ts`; setelah mengubah schema atau query jalankan `yarn typegen` dan commit `sanity.types.ts` + `sanity/schema.json` (CI gagal kalau tidak sinkron). Pakai tipe `<NAMA_QUERY>_RESULT` dari `@/sanity.types`, jangan menulis ulang bentuk data.
- Data CMS hanya lewat `fetchPageData` / `sanityFetch` (`sanity/lib/fetch.ts`) — di situ tag cache & draft mode diatur. Jangan `client.fetch` langsung.
- Draft mode menyisipkan penanda tak terlihat (stega) di string CMS. String yang dipakai untuk LOGIKA (class, URL, perbandingan, key) wajib `stegaClean(...)` dari `next-sanity`; metadata sudah `stega: false`.
- Halaman/tipe dokumen baru → tambahkan ke `presentationTool` (`sanity.config.tsx`: `mainDocuments` + `locations`), `app/sitemap.ts`, dan `PAGES` di `e2e/smoke.spec.ts`.
- React Compiler aktif — jangan menambah `useMemo`/`useCallback`/`memo` hanya untuk performa.
- Interaksi: GSAP/ScrollTrigger/useGSAP selalu diimpor dari `@/utils/gsap` (plugin terdaftar di sana) dan dipakai di dalam `useGSAP(() => …, { scope })` supaya dibersihkan saat pindah halaman; animasi dibungkus `gsap.matchMedia("(prefers-reduced-motion: no-preference)")`. Smooth scroll = Lenis global (`components/organisms/smooth-scroll.tsx`) — jangan membuat instance Lenis/Locomotive baru; pakai `useLenis()` dari `lenis/react` untuk scrollTo/event. Motion: `LazyMotion` + `m` untuk reveal sederhana. Contoh: `app/examples/scroll/`.

## Deviasi dari TOMO stack

_Belum ada._

## Catatan project

- Dibuat dari template `tomostudio/tomo-stack-template`.
