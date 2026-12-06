/**
 * Types placed by hand in a section. Hidden from the automatic list, or they
 * would appear twice in the Studio.
 */
export const hiddenDocumentTypes = ["home", "generalSettings", "footer"]

/**
 * One-document types (pages, settings). Editors can't create another one,
 * duplicate or delete them — only edit, publish, discard and restore
 * (sanity.config.tsx). Add every new singleton here AND in hiddenDocumentTypes.
 */
export const singletonTypes = new Set(["home", "generalSettings", "footer"])
