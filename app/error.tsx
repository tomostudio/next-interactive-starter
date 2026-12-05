"use client"

import Link from "next/link"
import Layout from "@/components/templates/layout"

export default function ErrorPage({
  reset,
}: {
  error: Error
  reset: () => void
}) {
  return (
    <Layout withoutFooter mainClassName="min-h-screen justify-center">
      <div className="flex min-h-screen flex-col items-start justify-center gap-4">
        <span className="text-6xl">Oops</span>
        <p>Terjadi kesalahan saat memuat halaman.</p>
        <div className="flex gap-4">
          <button
            type="button"
            onClick={reset}
            className="underline underline-offset-2"
          >
            Coba lagi
          </button>
          <Link href="/" className="underline underline-offset-2">
            Kembali ke beranda
          </Link>
        </div>
      </div>
    </Layout>
  )
}
