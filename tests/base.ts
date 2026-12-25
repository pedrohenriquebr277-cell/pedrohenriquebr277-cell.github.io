import { test as base, expect, type Page } from "@playwright/test";

/** Todo teste falha se a página registrar erro no console, exceção ou resposta HTTP com erro. */
export const test = base.extend({
  page: async ({ page }, usar) => {
    const erros: string[] = [];
    page.on("console", (m) => m.type() === "error" && erros.push(m.text()));
    page.on("pageerror", (e) => erros.push(e.message));
    page.on("response", (r) => r.status() >= 400 && erros.push(`${r.status()} ${r.url()}`));
    await usar(page);
    expect(erros).toEqual([]);
  },
});

export { expect };

export async function semRolagemHorizontal(page: Page) {
  expect(await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth)).toBe(0);
}

/** Abre cada link interno da página e confere se o destino e a âncora existem. */
export async function semLinkQuebrado(page: Page) {
  const links = await page.locator("a[href]").evaluateAll((as) => [...new Set(as.map((a) => (a as HTMLAnchorElement).href))]);
  expect(links.length).toBeGreaterThan(0);
  for (const link of new Set(links.map((l) => l.split("#")[0]))) expect((await page.request.get(link)).status(), link).toBe(200);
  for (const link of links.filter((l) => l.includes("#"))) {
    const id = link.split("#")[1];
    if (link.split("#")[0] === page.url().split("#")[0]) await expect(page.locator(`[id="${id}"]`), link).toHaveCount(1);
    else expect(await (await page.request.get(link)).text(), link).toContain(`id="${id}"`);
  }
}
