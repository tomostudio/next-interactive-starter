import type { Metadata } from "next"
import { fetchMetadata } from "@/utils/fetchMetadata"
import LenisWithGsapPageContent from "."

export const revalidate = 60

export async function generateMetadata(): Promise<Metadata> {
  const metadata = await fetchMetadata(null, "Lenis with GSAP")

  return {
    ...metadata,
    alternates: { canonical: "/alt/lenis-with-gsap" },
  }
}

export default function Page() {
  return <LenisWithGsapPageContent />
}
