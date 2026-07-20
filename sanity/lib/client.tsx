import { createClient } from "next-sanity"

import { apiVersion, dataset, projectId, useCdn } from "../env"

export const client = createClient({
  apiVersion,
  dataset,
  projectId,
  useCdn,
  // Tanpa ini, client ber-token ikut mengembalikan draft (drafts.<id>) sehingga
  // tiap dokumen yang punya draft muncul dua kali di hasil query.
  perspective: "published",
})
