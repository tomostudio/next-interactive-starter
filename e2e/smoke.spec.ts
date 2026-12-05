import AxeBuilder from "@axe-core/playwright"
import { expect, test } from "@playwright/test"

/** Add every route (and one example per dynamic route) here. */
const PAGES = ["/", "/examples/scroll"]

for (const path of PAGES) {
  test(`${path} loads without errors or serious a11y issues`, async ({
    page,
  }) => {
    const errors: string[] = []
    page.on("pageerror", (e) => errors.push(e.message))
    page.on("console", (m) => {
      if (m.type() === "error") errors.push(m.text())
    })

    const response = await page.goto(path)
    expect(response?.status()).toBeLessThan(400)

    const { violations } = await new AxeBuilder({ page }).analyze()
    const serious = violations
      .filter((v) => v.impact === "serious" || v.impact === "critical")
      .map((v) => `${v.id}: ${v.help} (${v.nodes.length}×)`)
    expect(serious).toEqual([])
    expect(errors).toEqual([])
  })
}
