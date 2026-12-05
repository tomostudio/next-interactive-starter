import type { Metadata } from "next"
import fetchPageData from "@/utils/fetchPageData"
import ScrollExample from "./index"

export const revalidate = 3600

/** Example only — delete `app/examples/` in client projects. */
export const metadata: Metadata = {
  title: "Scroll & animation examples",
  robots: { index: false, follow: false },
}

export default async function Page() {
  const { footerAPI } = await fetchPageData()
  return <ScrollExample footerAPI={footerAPI} />
}
