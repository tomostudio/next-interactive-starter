import type { Metadata } from "next"
import { fetchMetadata } from "@/utils/fetchMetadata"
import NewTriggerApplyPageContent from "."

export const revalidate = 60

export async function generateMetadata(): Promise<Metadata> {
  const metadata = await fetchMetadata(null, "New Trigger Apply")

  return {
    ...metadata,
    alternates: { canonical: "/alt/new-trigger-apply" },
  }
}

export default function Page() {
  return <NewTriggerApplyPageContent />
}
