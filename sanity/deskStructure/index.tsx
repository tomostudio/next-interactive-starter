import type { StructureResolver } from "sanity/structure"
import { hiddenDocumentTypes } from "./constants"
import { createPagesSection } from "./pages-section"
import { createSettingsSection } from "./settings-section"

const deskStructure: StructureResolver = (S) =>
  S.list()
    .title("Content")
    .items([
      ...S.documentTypeListItems().filter(
        (item) => !hiddenDocumentTypes.includes(item.getId() ?? ""),
      ),
      createPagesSection(S),
      createSettingsSection(S),
    ])

export default deskStructure
