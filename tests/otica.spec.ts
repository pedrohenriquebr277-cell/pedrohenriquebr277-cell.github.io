import { faixaDe, larguraTotal, modelos, reais } from "../app/otica/catalogo";
import { descontoPix, interpretar, precoFrete } from "../app/otica/sacola";
import { variacaoPara } from "../app/otica/vitrine";
import type { Locator, Page } from "@playwright/test";
import { expect, semLinkQuebrado, semRolagemHorizontal, test } from "./base";

const semNbsp = (valor: number) => reais(valor).replace(/\s/g, " ");

/** Clica no rótulo, como o cliente faz: o campo em si é invisível. */
const marcar = (onde: Page | Locator, rotulo: string | RegExp) => onde.locator("label").filter({ hasText: rotulo }).click();

test("vitrine mostra todos os modelos, sem link quebrado", async ({ page }) => {
  await page.goto("/otica/");
  await expect(page.getByRole("heading", { level: 1 })).toBeInViewport();
  await expect(page.getByRole("heading", { level: 3 })).toHaveText(modelos.map((m) => m.nome));
  await expect(page.getByText("Projeto conceito")).toBeVisible();
  await semRolagemHorizontal(page);
  await semLinkQuebrado(page);
});

test("toda página de modelo abre, com ficha certa e sem rolagem horizontal", async ({ page }) => {
  for (const m of modelos) {
    await page.goto(`/otica/${m.slug}/`);
    await expect(page.getByRole("heading", { level: 1, name: m.nome })).toBeVisible();
    await expect(page.locator("dl")).toContainText(`Largura total${larguraTotal(m, m.tamanhos[0])} mm`);
    await semRolagemHorizontal(page);
  }
});

test("fluxo principal: da vitrine ao fim do checkout", async ({ page }) => {
  await page.goto("/otica/");

  // Filtra e abre o Farol já na cor filtrada.
  await marcar(page, "Para grau");
  await marcar(page, "Larga");
  await marcar(page, "Mostarda");
  await expect(page.getByRole("status").filter({ hasText: "modelo" })).toContainText("1 modelo,");
  await page.getByRole("link", { name: /Farol/ }).click();
  await expect(page).toHaveURL(/\/otica\/farol\/\?cor=mostarda&lente=54$/);
  await expect(page.getByRole("radio", { name: "Mostarda" })).toBeChecked();

  // Voltar encontra os filtros como estavam.
  await page.goBack();
  await expect(page.getByRole("checkbox", { name: "Mostarda" })).toBeChecked();
  await expect(page.getByRole("heading", { level: 3 })).toHaveText(["Farol"]);
  await page.goForward();

  // Variações: tamanho sem estoque bloqueia a compra; a lente com grau muda o preço.
  await marcar(page, /Média/);
  await expect(page.getByRole("button", { name: "Esgotado nesta combinação" })).toBeDisabled();
  await marcar(page, /Verde garrafa/);
  await marcar(page, /Com grau/);
  await expect(page.getByText("R$ 749", { exact: true })).toBeVisible();
  for (const vista of ["No rosto", "Medidas"]) {
    await marcar(page, vista);
    await expect(page.getByRole("img", { name: /^Farol/ })).toBeVisible();
  }
  await page.getByRole("button", { name: "Pôr na sacola" }).click();
  await page.getByRole("link", { name: "Ver a sacola" }).click();

  // Sacola: quantidade, persistência ao recarregar.
  await expect(page.getByText("Verde garrafa, lente 51 mm, com grau")).toBeVisible();
  await page.getByRole("button", { name: "Pôr mais um par de Farol" }).click();
  await page.reload();
  await expect(page.getByRole("link", { name: "Sacola 2 pares" })).toBeVisible();
  await expect(page.getByRole("region", { name: "Resumo" })).toContainText("R$ 1.498");
  await expect(page.getByText("Frete padrão grátis")).toBeVisible();
  await semRolagemHorizontal(page);
  await semLinkQuebrado(page);
  await page.getByRole("link", { name: "Fechar pedido" }).click();

  // Checkout: valida antes de concluir e leva o foco ao primeiro erro.
  const concluir = page.getByRole("button", { name: "Concluir pedido simulado" });
  await concluir.click();
  await expect(page.getByLabel("Nome completo")).toBeFocused();
  await expect(page.getByLabel("Nome completo")).toHaveAccessibleDescription("Escreva nome e sobrenome.");
  await page.getByLabel("Nome completo").fill("Dora Lima");
  await page.getByLabel("E-mail").fill("dora@exemplo.com.br");
  await page.getByLabel("CEP").fill("0131-100");
  await page.getByLabel("Rua ou avenida").fill("Rua Augusta");
  await page.getByLabel("Número").fill("120");
  await page.getByLabel("Cidade").fill("São Paulo");
  await page.getByLabel("Estado").selectOption("SP");
  await concluir.click();
  await expect(page.getByLabel("CEP")).toBeFocused();
  await page.getByLabel("CEP").fill("01310-100");

  const resumo = page.getByRole("region", { name: "Resumo" });
  await expect(resumo).toContainText(`Total${semNbsp(1498 * 0.95)}`);
  await marcar(page, /Expresso/);
  await marcar(page, /Cartão de crédito/);
  await expect(resumo).toContainText("TotalR$ 1.543");
  await semRolagemHorizontal(page);
  await concluir.click();

  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Pedido simulado concluído");
  await expect(page.getByRole("heading", { level: 1 })).toBeFocused();
  await expect(page.getByText("nada foi cobrado nem enviado")).toBeVisible();
  await expect(page.getByRole("main")).toContainText("R$ 1.543");
  await expect(page.getByRole("link", { name: "Sacola 0 pares" })).toBeVisible();
  await semRolagemHorizontal(page);
  await semLinkQuebrado(page);
});

test("compra pela placa da entrada, com o acetato escolhido", async ({ page }) => {
  await page.goto("/otica/");
  const placa = page.getByRole("region", { name: "Modelo na placa" });
  await marcar(placa, "Azul piscina");
  await placa.getByRole("button", { name: "Pôr na sacola" }).click();
  await placa.getByRole("link", { name: "Ver a sacola" }).click();
  await expect(page.getByText("Azul piscina, lente 52 mm, só a armação")).toBeVisible();
  await page.getByRole("button", { name: "Remover Soslaio" }).click();
  await expect(page.getByText("Nada aqui ainda")).toBeVisible();
});

test("com armazenamento bloqueado, avisa em vez de fingir que guardou", async ({ page }) => {
  await page.addInitScript(() => {
    Storage.prototype.setItem = () => {
      throw new DOMException("bloqueado");
    };
  });
  await page.goto("/otica/farol/");
  await page.getByRole("button", { name: "Pôr na sacola" }).click();
  await expect(page.getByText("Seu navegador bloqueou o armazenamento")).toBeVisible();
  await expect(page.getByRole("link", { name: "Sacola 0 pares" })).toBeVisible();
});

test("filtros sem resultado mostram a saída", async ({ page }) => {
  await page.goto("/otica/");
  await marcar(page, "De sol");
  await marcar(page.getByRole("region", { name: "Vitrine" }), "Verde garrafa");
  await expect(page.getByText("Prateleira vazia")).toBeVisible();
  await semRolagemHorizontal(page);
  await page.getByRole("button", { name: "Limpar filtros" }).click();
  await expect(page.getByRole("heading", { level: 3 })).toHaveCount(modelos.length);
});

test("filtros e chips funcionam pelo teclado", async ({ page }) => {
  await page.goto("/otica/");
  await page.getByRole("checkbox", { name: "Para grau" }).focus();
  await page.keyboard.press("Space");
  await expect(page.getByRole("heading", { level: 3 })).toHaveCount(modelos.filter((m) => m.uso === "grau").length);
});

test("com movimento reduzido, nada se anima", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/otica/");
  expect(await page.evaluate(() => document.getAnimations().length)).toBe(0);
});

test("regras do catálogo e da sacola", () => {
  // Filtros valem para a mesma variação: Farol mostarda só existe no tamanho largo.
  const farol = modelos.find((m) => m.slug === "farol")!;
  expect(variacaoPara(farol, { uso: [], largura: ["media"], cor: ["mostarda"] })).toBeUndefined();
  expect(variacaoPara(farol, { uso: [], largura: [], cor: ["mostarda"] })?.tamanho.lente).toBe(54);
  expect(new Set(modelos.flatMap((m) => m.tamanhos.map((t) => faixaDe(m, t))))).toEqual(new Set(["estreita", "media", "larga"]));

  // O que vem do navegador não é confiável.
  const item = { modelo: "farol", cor: "graxa", lente: 51, opcao: "apresentacao", qtd: 1 };
  expect(interpretar(JSON.stringify([item]))).toHaveLength(1);
  const ruins = [
    { modelo: "x" },
    { cor: "mostarda" },
    { cor: "rosa" },
    { lente: 1 },
    { opcao: "solar" },
    { qtd: 0 },
    { qtd: 1.5 },
    { qtd: "2" },
  ];
  expect(interpretar(JSON.stringify([null, 3, ...ruins.map((r) => ({ ...item, ...r }))]))).toEqual([]);
  expect(interpretar(JSON.stringify([{ ...item, qtd: 99 }]))[0].qtd).toBe(5);
  for (const texto of [null, "", "{", "{}", "null"]) expect(interpretar(texto)).toEqual([]);

  expect(precoFrete("padrao", 599)).toBe(24);
  expect(precoFrete("padrao", 600)).toBe(0);
  expect(precoFrete("expresso", 600)).toBe(45);
  expect(descontoPix(489)).toBe(24.45);
});
