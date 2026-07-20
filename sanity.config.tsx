/**
 * Konfigurasi Sanity Studio yang di-mount di route `/app/admin/[[...index]]/page.tsx`
 * lewat basePath "/admin".
 */

import { visionTool } from "@sanity/vision"
import { defineConfig } from "sanity"
import { deskTool } from "sanity/desk"
import StudioLogo from "./sanity/components/studio-logo"
import deskStructure from "./sanity/deskStructure"
// Go to https://www.sanity.io/docs/api-versioning to learn how API versioning works
import { apiVersion, dataset, projectId } from "./sanity/env"
import { schemaTypes } from "./sanity/schemas"

export default defineConfig({
  title: "Sanity Starter",
  icon: StudioLogo,
  basePath: "/admin",
  projectId: projectId ?? "",
  dataset: dataset ?? "",
  plugins: [
    deskTool({
      structure: deskStructure,
    }),
    // Vision is a tool that lets you query your content with GROQ in the studio
    // https://www.sanity.io/docs/the-vision-plugin
    visionTool({ defaultApiVersion: apiVersion }),
  ],
  schema: {
    types: schemaTypes,
  },
})
