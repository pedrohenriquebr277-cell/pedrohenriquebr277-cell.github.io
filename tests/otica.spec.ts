import type { Locator, Page } from "@playwright/test";
import { achar, daLoja, faixaDe, larguraTotal, lojas, modelos, reais, type Loja } from "../app/_loja/catalogo";
import { descontoPix, interpretar, precoFrete } from "../app/_loja/sacola";
import { expect, semLinkQuebrado, semRolagemHorizontal, test } from "./base";

const semNbsp = (valor: number) => reais(valor).replace(/\s/g, " ");

/** Clica no rótulo, como o cliente faz: o campo em si é invisível. */
const marcar = (onde: Page | Locator, rotulo: string | RegExp) => onde.locator("label").filter({ hasText: rotulo }).click();

async function semRolagemEmTodaLargura(page: Page) {
  const tamanho = page.viewportSize()!;
  for (const width of [320, 390, 768, 1024, 1440, 1920]) {
    await page.setViewportSize({ ...tamanho, width });
    await semRolagemHorizontal(page);
  }
  await page.setViewportSize(tamanho);
}

/** O que muda de uma loja para a outra; o resto do fluxo é o mesmo. `comprado` tem dois tamanhos com estoque. */
const casos = {
  otica: { titulo: "Até onde a vista alcança", esgotado: "butuca", comprado: "soslaio" },
  "otica-casco": { titulo: "Olho no olho", esgotado: "relance", comprado: "rabo-de-olho" },
};

for (const loja of Object.keys(lojas) as Loja[]) {
  const nome = lojas[loja];
  const { titulo, esgotado, comprado } = casos[loja];

  test(`${nome}: abertura inteira, fotos carregadas e nenhum link quebrado`, async ({ page }) => {
    await page.goto(`/${loja}/`);
    await expect(page).toHaveTitle(new RegExp(nome));
    await expect(page.getByRole("heading", { level: 1, name: titulo })).toBeInViewport({ ratio: 1 });
    await expect(page.getByRole("link", { name: "Ver armações" }).first()).toBeInViewport({ ratio: 1 });
    await expect(page.getByText("Projeto conceito")).toBeVisible();
    await expect(page.getByText(/cartão de banco/i)).toHaveCount(0);
    for (const foto of await page.locator("img:visible").all()) {
      await foto.scrollIntoViewIfNeeded();
      await expect(foto).not.toHaveJSProperty("naturalWidth", 0);
    }
    await semLinkQuebrado(page);
    await semRolagemEmTodaLargura(page);
  });

  test(`${nome}: toda página de armação abre, com foto e medidas certas`, async ({ page }) => {
    for (const m of daLoja(loja)) {
      await page.goto(`/${loja}/${m.slug}/`);
      await expect(page.getByRole("heading", { level: 1, name: m.nome })).toBeVisible();
      await expect(page.getByRole("img", { name: m.alt })).not.toHaveJSProperty("naturalWidth", 0);
      const largura = m.tamanhos.map((t) => `${larguraTotal(m, t)} mm`).join(" ");
      await expect(page.getByRole("row", { name: `Largura total ${largura}` })).toBeVisible();
      await expect(
        page
          .getByRole("region", { name: "Outras armações" })
          .or(page.getByRole("region", { name: "Do mesmo casco" }))
          .getByRole("heading", { level: 3 }),
      ).toHaveText(
        daLoja(loja)
          .filter((o) => o !== m)
          .map((o) => o.nome),
      );
      await semRolagemEmTodaLargura(page);
    }
    await semLinkQuebrado(page);
  });

  test(`${nome}: tamanho esgotado bloqueia a compra`, async ({ page }) => {
    const modelo = achar(esgotado);
    await page.goto(`/${loja}/${esgotado}/`);
    await marcar(
      page,
      faixaDe(
        modelo,
        modelo.tamanhos.find((t) => t.esgotado)!,
      ),
    );
    await expect(page.getByRole("button", { name: "Esgotado neste tamanho" })).toBeDisabled();
    await marcar(
      page,
      faixaDe(
        modelo,
        modelo.tamanhos.find((t) => !t.esgotado)!,
      ),
    );
    await expect(page.getByRole("button", { name: "Pôr na sacola" })).toBeEnabled();
  });

  test(`${nome}: da vitrine ao fim do checkout`, async ({ page }) => {
    const modelo = achar(comprado);
    const [, maior] = modelo.tamanhos;
    const dois = 2 * (modelo.preco + 220);
    await page.goto(`/${loja}/`);
    await page.getByRole("link", { name: modelo.nome }).click();
    await expect(page).toHaveURL(`/${loja}/${comprado}/`);

    // Variações: o tamanho muda o que vai para a sacola; a lente com grau muda o preço.
    await marcar(page, faixaDe(modelo, maior));
    await marcar(page, /Com grau/);
    await expect(page.getByText(semNbsp(modelo.preco + 220), { exact: true })).toBeVisible();
    await page.getByRole("button", { name: "Pôr na sacola" }).click();
    await page.getByRole("link", { name: "Ver a sacola" }).click();

    // Sacola: quantidade, persistência ao recarregar.
    await expect(page.getByText(`Lente ${maior.lente} mm, com grau`)).toBeVisible();
    await page.getByRole("button", { name: `Pôr mais um par de ${modelo.nome}` }).click();
    await page.reload();
    await expect(page.getByRole("link", { name: "Sacola 2 pares" })).toBeVisible();
    await expect(page.getByRole("region", { name: "Resumo" })).toContainText(semNbsp(dois));
    await expect(page.getByText("Frete padrão grátis")).toBeVisible();
    await semRolagemEmTodaLargura(page);
    await semLinkQuebrado(page);
    await page.getByRole("link", { name: "Fechar pedido" }).click();

    // Checkout: pede a receita só porque há lente de grau; valida e leva o foco ao primeiro erro.
    await expect(page.getByLabel("Foto da receita")).toBeVisible();
    await semRolagemEmTodaLargura(page);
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
    await expect(resumo).toContainText(`Total${semNbsp(dois * 0.95)}`);
    await marcar(page, /Expresso/);
    await marcar(page, /Cartão de crédito/);
    await expect(resumo).toContainText(`Total${semNbsp(dois + 45)}`);
    await concluir.click();

    await expect(page.getByRole("heading", { level: 1 })).toHaveText("Pedido simulado concluído");
    await expect(page.getByRole("heading", { level: 1 })).toBeFocused();
    await expect(page.getByText("nada foi cobrado nem enviado")).toBeVisible();
    await expect(page.getByRole("main")).toContainText(semNbsp(dois + 45));
    await expect(page.getByRole("link", { name: "Sacola 0 pares" })).toBeVisible();
    await semRolagemEmTodaLargura(page);
    await semLinkQuebrado(page);
  });

  test(`${nome}: com armazenamento bloqueado, avisa em vez de fingir que guardou`, async ({ page }) => {
    await page.addInitScript(() => {
      Storage.prototype.setItem = () => {
        throw new DOMException("bloqueado");
      };
    });
    await page.goto(`/${loja}/${comprado}/`);
    await page.getByRole("button", { name: "Pôr na sacola" }).click();
    await expect(page.getByText("Seu navegador bloqueou o armazenamento")).toBeVisible();
    await expect(page.getByRole("link", { name: "Sacola 0 pares" })).toBeVisible();
  });

  test(`${nome}: com movimento reduzido, nada se anima`, async ({ page }) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto(`/${loja}/`);
    expect(await page.evaluate(() => document.getAnimations().length)).toBe(0);
  });
}

test("as sacolas são separadas; tamanho e lente funcionam pelo teclado", async ({ page }) => {
  await page.goto("/otica/mirante/");
  await page.getByRole("radio", { name: /^Solar Lente/ }).focus();
  await page.keyboard.press("ArrowDown");
  await expect(page.getByRole("radio", { name: /Solar com grau/ })).toBeChecked();
  await page.getByRole("button", { name: "Pôr na sacola" }).press("Enter");
  await expect(page.getByRole("link", { name: "Sacola 1 par" })).toBeVisible();
  await page.goto("/otica-casco/sacola/");
  await expect(page.getByText("Nada aqui ainda")).toBeVisible();
  await page.goto("/otica/sacola/");
  await page.getByRole("button", { name: "Remover Mirante" }).click();
  await expect(page.getByText("Nada aqui ainda")).toBeVisible();
});

test("sem lente de grau, o checkout não pede receita", async ({ page }) => {
  await page.goto("/otica-casco/luneta/");
  await page.getByRole("button", { name: "Pôr na sacola" }).click();
  await page.goto("/otica-casco/checkout/");
  await expect(page.getByLabel("Nome completo")).toBeVisible();
  await expect(page.getByLabel("Foto da receita")).toHaveCount(0);
});

test("Casco: a lente segue o mouse; no toque, arrastar a lente e rolar a página são gestos separados", async ({ page, isMobile }) => {
  await page.goto("/otica-casco/");
  const lente = () =>
    page.locator(".aro").evaluate((e) => {
      const [aro, area] = [e.getBoundingClientRect(), e.parentElement!.getBoundingClientRect()];
      return { x: aro.left + aro.width / 2 - area.left, y: aro.top + aro.height / 2 - area.top };
    });
  const quadro = page.locator(".quadro");
  await expect(page.getByText("Arraste a lente para ler")).toBeVisible({ visible: isMobile });
  await expect(page.getByText("Passe o mouse para ler")).toBeVisible({ visible: !isMobile });

  const topo = await quadro.evaluate((e) => e.getBoundingClientRect().top + scrollY - innerHeight * 0.5);
  await page.evaluate((y) => scrollTo({ top: y, behavior: "instant" }), topo);
  await page.waitForTimeout(400);
  const antes = await lente();
  const caixa = (await quadro.boundingBox())!;

  if (!isMobile) {
    // Só passar por cima, sem apertar botão.
    await page.mouse.move(caixa.x + caixa.width * 0.25, caixa.y + caixa.height * 0.6);
    await expect.poll(async () => antes.x - (await lente()).x).toBeGreaterThan(80);
    await expect.poll(async () => (await lente()).y - antes.y).toBeGreaterThan(80);
    // Sem atraso: no quadro seguinte ao movimento, a lente já está debaixo do mouse.
    await page.evaluate(() => {
      addEventListener(
        "pointermove",
        (m) =>
          requestAnimationFrame(() => {
            const aro = document.querySelector(".aro")!.getBoundingClientRect();
            document.body.dataset.atraso = String(Math.abs(aro.left + aro.width / 2 - m.clientX));
          }),
        { once: true },
      );
    });
    await page.mouse.move(caixa.x + caixa.width * 0.6, caixa.y + caixa.height * 0.6);
    await expect(page.locator("body")).toHaveAttribute("data-atraso", /^[01](\.|$)/);
    return;
  }
  const rolagem = () => page.evaluate(() => scrollY);
  const cdp = await page.context().newCDPSession(page);
  async function arrastar(x: number, y: number, dx: number, dy: number) {
    await cdp.send("Input.dispatchTouchEvent", { type: "touchStart", touchPoints: [{ x, y }] });
    for (let i = 1; i <= 12; i++) {
      await cdp.send("Input.dispatchTouchEvent", { type: "touchMove", touchPoints: [{ x: x + (dx * i) / 12, y: y + (dy * i) / 12 }] });
      await page.waitForTimeout(16);
    }
    await cdp.send("Input.dispatchTouchEvent", { type: "touchEnd", touchPoints: [] });
    await page.waitForTimeout(300);
  }

  // Na lente, pega fora do centro: ela anda o mesmo que o dedo e a página fica parada.
  const paginaAntes = await rolagem();
  await arrastar(caixa.x + antes.x + 40, caixa.y + antes.y + 30, -50, 150);
  const depois = await lente();
  expect(await rolagem()).toBe(paginaAntes);
  expect(depois.x - antes.x).toBeCloseTo(-50, 0);
  expect(depois.y - antes.y).toBeCloseTo(150, 0);

  // Fora da lente, sobre as letras: a página rola e a lente fica onde estava.
  await arrastar(caixa.x + caixa.width / 2, caixa.y + 60, 20, -150);
  expect(await rolagem()).toBeGreaterThan(paginaAntes + 80);
  expect(await lente()).toEqual(depois);
});

test("regras do catálogo e da sacola", () => {
  // Os tamanhos de um mesmo modelo têm nomes diferentes, senão o cliente não os distingue.
  for (const m of modelos) expect(new Set(m.tamanhos.map((t) => faixaDe(m, t))).size, m.nome).toBe(m.tamanhos.length);
  expect(new Set(modelos.map((m) => m.slug)).size).toBe(modelos.length);

  // O que vem do navegador não é confiável.
  const item = { modelo: "butuca", lente: 48, opcao: "apresentacao", qtd: 1 };
  expect(interpretar("otica", JSON.stringify([item]))).toHaveLength(1);
  expect(interpretar("otica-casco", JSON.stringify([item]))).toEqual([]);
  const ruins = [{ modelo: "x" }, { lente: 1 }, { lente: 52 }, { opcao: "solar" }, { qtd: 0 }, { qtd: 1.5 }, { qtd: "2" }];
  expect(interpretar("otica", JSON.stringify([null, 3, ...ruins.map((r) => ({ ...item, ...r }))]))).toEqual([]);
  expect(interpretar("otica", JSON.stringify([{ ...item, qtd: 99 }]))[0].qtd).toBe(5);
  for (const texto of [null, "", "{", "{}", "null"]) expect(interpretar("otica", texto)).toEqual([]);

  expect(precoFrete("padrao", 599)).toBe(24);
  expect(precoFrete("padrao", 600)).toBe(0);
  expect(precoFrete("expresso", 600)).toBe(45);
  expect(descontoPix(489)).toBe(24.45);
});
