import { BiBookOpen } from "react-icons/bi"
import type { StructureBuilder } from "sanity/desk"

export const createPostSection = (S: StructureBuilder) =>
  S.documentTypeListItem("postList").icon(() => <BiBookOpen />)
