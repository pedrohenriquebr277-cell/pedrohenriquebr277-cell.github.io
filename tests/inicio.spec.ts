import { sites } from "../app/(inicio)/sites";
import { expect, semLinkQuebrado, semRolagemHorizontal, test } from "./base";

test("página inicial apresenta e abre cada site", async ({ page }) => {
  for (const site of sites) {
    await page.goto("/");
    await expect(page.getByRole("heading", { level: 2 })).toHaveText(sites.map((s) => s.nome));
    await expect(page.getByText("Projeto conceito")).toBeVisible();
    await semRolagemHorizontal(page);
    await semLinkQuebrado(page);
    await page.getByRole("link", { name: site.nome }).click();
    await expect(page).toHaveURL(site.rota);
    await expect(page).toHaveTitle(new RegExp(site.nome));
  }
});

test("as telas dos sites aparecem sem corte lateral em qualquer largura", async ({ page }) => {
  await page.goto("/");
  for (const width of [320, 390, 768, 1024, 1280, 1920]) {
    await page.setViewportSize({ width, height: 800 });
    const cortadas = await page
      .locator("main img")
      .evaluateAll(
        (fotos: HTMLImageElement[]) =>
          fotos.filter((f) => f.clientWidth / f.clientHeight < Number(f.getAttribute("width")) / Number(f.getAttribute("height"))).length,
      );
    expect(cortadas, `${width}px`).toBe(0);
  }
});
