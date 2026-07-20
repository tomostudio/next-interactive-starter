import type { Metadata } from "next"
import { fetchMetadata } from "@/utils/fetchMetadata"
import NoLocoPageContent from "."

export const revalidate = 60

export async function generateMetadata(): Promise<Metadata> {
  const metadata = await fetchMetadata(null, "No Loco")

  return {
    ...metadata,
    alternates: { canonical: "/alt/no-loco" },
  }
}

export default function Page() {
  return <NoLocoPageContent />
}
