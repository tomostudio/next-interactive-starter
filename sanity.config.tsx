"use client"

/**
 * Sanity Studio, mounted at /admin by app/admin/[[...index]]/page.tsx.
 */
import { visionTool } from "@sanity/vision"
import { defineConfig } from "sanity"
import {
  defineDocuments,
  defineLocations,
  presentationTool,
} from "sanity/presentation"
import { structureTool } from "sanity/structure"
import { media } from "sanity-plugin-media"
import { StudioLogo } from "./sanity/components/studio-logo"
import deskStructure from "./sanity/deskStructure"
import { singletonTypes } from "./sanity/deskStructure/constants"
import { apiVersion, dataset, projectId } from "./sanity/env"
import { schemaTypes } from "./sanity/schemas"

export default defineConfig({
  title: "Project Name",
  icon: StudioLogo,
  basePath: "/admin",
  projectId,
  dataset,
  plugins: [
    structureTool({ structure: deskStructure }),
    // Live preview of drafts on the site with click-to-edit (Visual Editing).
    // Add a route here for every page/document type the client edits.
    presentationTool({
      previewUrl: { previewMode: { enable: "/api/draft-mode/enable" } },
      resolve: {
        mainDocuments: defineDocuments([
          { route: "/", filter: `_type == "home"` },
        ]),
        locations: {
          home: defineLocations({
            locations: [{ title: "Home", href: "/" }],
          }),
        },
      },
    }),
    visionTool({ defaultApiVersion: apiVersion }),
    // Media library: browse, tag, search and replace assets (incl. unused ones).
    media(),
  ],
  schema: {
    types: schemaTypes,
    // No "create new" for singletons (the global + menu and references).
    templates: (templates) =>
      templates.filter(({ schemaType }) => !singletonTypes.has(schemaType)),
  },
  document: {
    // Singletons: no duplicate / delete / unpublish — a second Home or a
    // deleted Settings document breaks the site.
    actions: (input, context) =>
      singletonTypes.has(context.schemaType)
        ? input.filter(
            ({ action }) =>
              action &&
              ["publish", "discardChanges", "restore"].includes(action),
          )
        : input,
  },
})
