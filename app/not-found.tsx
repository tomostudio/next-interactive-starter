import Link from "next/link"
import Layout from "@/components/templates/layout"

export default function NotFound() {
  return (
    <Layout withoutFooter mainClassName="min-h-screen justify-center">
      <div className="flex min-h-screen flex-col items-start justify-center gap-4">
        <span className="text-6xl">404</span>
        <p>Page not found.</p>
        <Link href="/" className="underline underline-offset-2">
          Back to home
        </Link>
      </div>
    </Layout>
  )
}
