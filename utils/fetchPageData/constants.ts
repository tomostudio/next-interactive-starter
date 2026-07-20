import type { QueriesMap } from "./types"

/**
 * Selalu ikut di setiap pemanggilan fetchPageData, sehingga tiap page dapat
 * settingAPI + footerAPI tanpa perlu memintanya.
 */
export const BASE_QUERIES: QueriesMap = {
  settingAPI: `*[_type == "generalSettings"][0]`,
  footerAPI: `*[_type == "footer"][0]`,
}
