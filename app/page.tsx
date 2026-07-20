import type { Metadata } from "next"
import { fetchMetadata } from "@/utils/fetchMetadata"
import HomePageContent from "./home"

export const revalidate = 60

export async function generateMetadata(): Promise<Metadata> {
  const metadata = await fetchMetadata(null, "Next Interactive Starter")

  return {
    ...metadata,
    alternates: { canonical: "/" },
  }
}

export default function Page() {
  return <HomePageContent />
}
