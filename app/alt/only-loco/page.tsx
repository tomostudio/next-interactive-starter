import type { Metadata } from "next"
import { fetchMetadata } from "@/utils/fetchMetadata"
import OnlyLocoPageContent from "."

export const revalidate = 60

export async function generateMetadata(): Promise<Metadata> {
  const metadata = await fetchMetadata(null, "Only Loco")

  return {
    ...metadata,
    alternates: { canonical: "/alt/only-loco" },
  }
}

export default function Page() {
  return <OnlyLocoPageContent />
}
