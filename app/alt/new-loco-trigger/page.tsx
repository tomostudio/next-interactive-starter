import type { Metadata } from "next"
import { fetchMetadata } from "@/utils/fetchMetadata"
import NewLocoTriggerPageContent from "."

export const revalidate = 60

export async function generateMetadata(): Promise<Metadata> {
  const metadata = await fetchMetadata(null, "New Loco Trigger")

  return {
    ...metadata,
    alternates: { canonical: "/alt/new-loco-trigger" },
  }
}

export default function Page() {
  return <NewLocoTriggerPageContent />
}
