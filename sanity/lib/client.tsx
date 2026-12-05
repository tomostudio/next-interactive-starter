import { createClient } from "next-sanity"
import { apiVersion, dataset, projectId, token, useCdn } from "@/sanity/env"

export const client = createClient({
  apiVersion,
  dataset,
  projectId,
  token,
  useCdn,
  // Without this a tokened client also returns drafts, so every document that
  // has one shows up twice.
  perspective: "published",
})
