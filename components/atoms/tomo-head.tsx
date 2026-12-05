const SIGNATURE = `
/*
 88888888   8888888   888    888   8888888
    88    88888888888 8888  8888 88888888888
    88    88888888888 88 8888 88 88888888888
    88    88888888888 88  88  88 88888888888
    88      8888888   88      88   8888888
 8888888 88888888 88     88 8888888  88   8888888
 88         88    88     88 88    88 88 88888888888
 8888888    88    88     88 88    88 88 88888888888
      88    88    88     88 88    88 88 88888888888
 8888888    88     8888888  8888888  88   8888888

 site by https://tomostudio.id
*/
`

/** TOMO Studio ASCII signature, rendered inside <head> of app/layout.tsx. */
const TOMOStudioHead = () => (
  // biome-ignore lint/security/noDangerouslySetInnerHtml: static comment-only script
  <script dangerouslySetInnerHTML={{ __html: SIGNATURE }} />
)

export default TOMOStudioHead
