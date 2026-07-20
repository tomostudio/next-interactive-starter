import type { StructureBuilder, StructureResolverContext } from "sanity/desk"
import { hiddenDocumentTypes } from "./constants"
import { createPostSection } from "./post-section"
import { createSettingsSection } from "./settings-section"

const deskStructure = (
  S: StructureBuilder,
  _context: StructureResolverContext,
) =>
  S.list()
    .title("Content")
    .items([
      ...S.documentTypeListItems().filter(
        (listItem) => !hiddenDocumentTypes.includes(listItem.getId() ?? ""),
      ),
      createPostSection(S),
      createSettingsSection(S),
    ])

export default deskStructure
