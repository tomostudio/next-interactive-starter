import type { Metadata } from "next"
import { fetchMetadata } from "@/utils/fetchMetadata"
import LocoNoSmoothPageContent from "."

export const revalidate = 60

export async function generateMetadata(): Promise<Metadata> {
  const metadata = await fetchMetadata(null, "Loco No Smooth")

  return {
    ...metadata,
    alternates: { canonical: "/alt/loco-no-smooth" },
  }
}

export default function Page() {
  return <LocoNoSmoothPageContent />
}
