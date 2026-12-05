import type { Metadata } from "next"
import fetchMetadata from "@/utils/fetchMetadata"
import fetchPageData from "@/utils/fetchPageData"
import HomePage from "./index"
import { HOME_METADATA_QUERY, HOME_PAGE_QUERY } from "./queries"
import type { HomeData } from "./types"

export const revalidate = 60

export const generateMetadata = (): Promise<Metadata> =>
  fetchMetadata(HOME_METADATA_QUERY)

export default async function Page() {
  const { footerAPI, homeAPI } = await fetchPageData<{
    homeAPI: HomeData | null
  }>({ homeAPI: HOME_PAGE_QUERY })

  return <HomePage footerAPI={footerAPI} homeAPI={homeAPI} />
}
