import QRCode from "qrcode";
import { cardapio, filtrar } from "../app/restaurante/cardapio";
import { urlCardapio } from "../app/restaurante/config";
import { expect, semLinkQuebrado, semRolagemHorizontal, test } from "./base";

const pratos = cardapio.flatMap((c) => c.pratos);

test("abre direto no cardápio, com todos os pratos", async ({ page }) => {
  await page.goto("/restaurante/");
  await expect(page.getByRole("heading", { level: 1, name: "Sarnambi" })).toBeVisible();
  await expect(page.getByRole("heading", { level: 3 })).toHaveCount(pratos.length);
  await expect(page.getByRole("heading", { name: pratos[0].nome })).toBeInViewport();
  await expect(page.getByText("Projeto conceito")).toBeVisible();
  await expect(page.getByText(/carrinho|adicionar|entrega|whatsapp|cadastr/i)).toHaveCount(0);
  await semRolagemHorizontal(page);
  await semLinkQuebrado(page);
});

test("fluxo principal: categoria, busca, filtro e prato", async ({ page }) => {
  await page.goto("/restaurante/");
  const categorias = page.getByRole("navigation", { name: "Categorias" });

  await categorias.getByRole("link", { name: "Da brasa" }).click();
  await expect(page.getByRole("heading", { level: 2, name: "Da brasa" })).toBeInViewport();
  await expect(categorias.getByRole("link", { name: "Da brasa" })).toHaveAttribute("aria-current", "true");
  await expect(categorias.getByRole("link", { name: "Da brasa" })).toBeInViewport({ ratio: 0.99 }); // posição fracionária: 1 falharia por meio pixel

  // Do meio da página, o botão da barra fixa leva de volta à busca.
  const irBusca = page.getByRole("button", { name: "Ir para a busca" });
  if (await irBusca.isVisible()) {
    await irBusca.click();
    await expect(page.getByRole("searchbox")).toBeFocused();
  }

  // Busca sem acento encontra o prato com acento.
  await page.getByRole("searchbox", { name: "Buscar no cardápio" }).fill("camarao");
  const comCamarao = filtrar("camarao", []).flatMap((c) => c.pratos);
  await expect(page.getByRole("status")).toContainText(`${comCamarao.length} pratos encontrados`);
  await expect(page.getByRole("heading", { level: 3 })).toHaveText(comCamarao.map((p) => p.nome));

  await page.getByText("Picante", { exact: true }).first().click();
  await expect(page.getByRole("status")).toContainText("1 prato encontrado");
  await semRolagemHorizontal(page);

  await expect(categorias.getByRole("link")).toHaveAttribute("aria-current", "true");

  await page.getByRole("link", { name: /Camarão com malagueta/ }).click();
  const painel = page.getByRole("dialog", { name: "Camarão com malagueta" });
  await expect(painel).toBeVisible();
  await expect(painel).toContainText("R$ 124");
  await expect(painel).toContainText("5 unidades");
  await expect(painel).toContainText("Contém crustáceos, leite.");
  await expect(painel.getByRole("img")).toHaveJSProperty("complete", true);
  await semRolagemHorizontal(page);

  // O Voltar do celular fecha o painel e mantém busca e filtro.
  await page.goBack();
  await expect(painel).toBeHidden();
  await expect(page.getByRole("status")).toContainText("1 prato encontrado");
  await page.getByRole("button", { name: "Limpar busca e filtros" }).click();
  await expect(page.getByRole("heading", { level: 3 })).toHaveCount(pratos.length);
});

test("filtros se somam e batem com os dados", async ({ page }) => {
  await page.goto("/restaurante/");
  const filtros = page.getByRole("group", { name: "Mostrar só pratos" });
  await filtros.getByText("Vegetariano").click();
  await filtros.getByText("Sem glúten").click();
  const esperados = pratos.filter((p) => p.dietas.includes("vegetariano") && p.dietas.includes("semGluten"));
  await expect(page.getByRole("heading", { level: 3 })).toHaveText(esperados.map((p) => p.nome));
});

test("busca sem resultado explica e deixa recomeçar", async ({ page }) => {
  await page.goto("/restaurante/");
  await page.getByRole("searchbox").fill("picanha");
  await expect(page.getByRole("heading", { name: "Isso não tem hoje." })).toBeVisible();
  await page.getByRole("button", { name: "Limpar busca e filtros" }).click();
  await expect(page.getByRole("heading", { level: 3 })).toHaveCount(pratos.length);
});

test("prato esgotado é sinalizado na lista e no painel", async ({ page }) => {
  const esgotado = pratos.find((p) => p.esgotado)!;
  await page.goto("/restaurante/");
  await expect(page.getByRole("link", { name: /Esgotado hoje/ })).toHaveCount(pratos.filter((p) => p.esgotado).length);
  // Link direto para o prato: abre o painel, e Esc fecha sem sair da página.
  await page.goto(`/restaurante/?prato=${esgotado.slug}`);
  const painel = page.getByRole("dialog", { name: esgotado.nome });
  await expect(painel).toContainText("Esgotado hoje");
  await page.keyboard.press("Escape");
  await expect(painel).toBeHidden();
  await expect(page).toHaveURL(/\/restaurante\/$/);
});

test("toque no prato antes de a página terminar de carregar também abre o painel", async ({ page }) => {
  await page.goto("/restaurante/", { waitUntil: "commit" });
  await page.getByRole("link", { name: /Lula frita/ }).click();
  await expect(page.getByRole("dialog", { name: "Lula frita" })).toBeVisible();
});

test("plaquinha imprimível traz o QR code do endereço configurado", async ({ page }) => {
  await page.goto("/restaurante/qrcode/");
  const qr = page.getByRole("img", { name: `QR code para ${urlCardapio}` });
  await expect(qr).toBeVisible();
  const esperado = await QRCode.toString(urlCardapio, { type: "svg", errorCorrectionLevel: "M", margin: 0 });
  const tracado = (svg: string) => svg.match(/ d="(M[^"]+)"/g)?.at(-1);
  expect(tracado(await qr.innerHTML())).toBe(tracado(esperado));
  await semRolagemHorizontal(page);
  await semLinkQuebrado(page);
  await expect(page.getByRole("region", { name: "Plaquinha para imprimir" })).toHaveCSS("background-color", "rgb(255, 255, 255)");
  await page.emulateMedia({ media: "print" });
  await expect(page.getByRole("button", { name: "Imprimir" })).toBeHidden();
  await expect(qr).toBeVisible();
});
