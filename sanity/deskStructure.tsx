import {
  BiBookOpen,
  BiCard,
  BiCaretDownSquare,
  BiSliderAlt,
} from "react-icons/bi"
import type { StructureBuilder, StructureResolverContext } from "sanity/desk"

const deskStructure = (
  S: StructureBuilder,
  _context: StructureResolverContext,
) =>
  S.list()
    .title("Content")
    .items([
      ...S.documentTypeListItems().filter(
        (listItem: { getId: () => string | undefined }) =>
          !["postList", "footer", "generalSettings"].includes(
            listItem.getId() ?? "",
          ),
      ),
      S.documentTypeListItem("postList").icon(() => <BiBookOpen />),
      S.listItem()
        .title("Settings")
        .icon(() => <BiSliderAlt />)
        .child(
          S.list()
            .title("Settings")
            .items([
              S.listItem()
                .title("General")
                .icon(() => <BiCard />)
                .child(
                  S.document()
                    .schemaType("generalSettings")
                    .documentId("generalSettings"),
                ),
              S.listItem()
                .title("Footer")
                .icon(() => <BiCaretDownSquare />)
                .child(S.document().schemaType("footer").documentId("footer")),
            ]),
        ),
    ])

export default deskStructure
