import { BiCard, BiCaretDownSquare, BiSliderAlt } from "react-icons/bi"
import type { StructureBuilder } from "sanity/desk"

export const createSettingsSection = (S: StructureBuilder) =>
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
    )
