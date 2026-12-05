/**
 * Lets `sanity <command>` run in this folder. Reads process.env directly: the
 * CLI runs outside the Next bundler, so it cannot use sanity/env.
 */
import { defineCliConfig } from "sanity/cli"

export default defineCliConfig({
  api: {
    projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID,
    dataset: process.env.NEXT_PUBLIC_SANITY_DATASET,
  },
  // `yarn typegen`: schema → sanity/schema.json, then every `defineQuery` in
  // app/, utils/ and sanity/ → typed results in sanity.types.ts.
  typegen: {
    path: "./{app,utils,sanity}/**/*.{ts,tsx}",
    schema: "./sanity/schema.json",
    generates: "./sanity.types.ts",
    overloadClientMethods: true,
  },
})
