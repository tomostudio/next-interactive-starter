import type { SchemaTypeDefinition } from "sanity"
import * as block from "./block"
import * as list from "./list"
import * as pages from "./pages"
import * as settings from "./settings"

/** Every schema type; a type missing here does not exist in the Studio. */
export const schemaTypes: SchemaTypeDefinition[] = [
  // `list` starts empty in the template, so its values are typed `unknown`.
  ...(Object.values(list) as SchemaTypeDefinition[]),
  ...Object.values(pages),
  ...Object.values(settings),
  ...Object.values(block),
]
