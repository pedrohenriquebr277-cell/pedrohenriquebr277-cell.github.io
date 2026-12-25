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
