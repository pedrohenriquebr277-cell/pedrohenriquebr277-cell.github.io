// Mede o primeiro carregamento em 390px: peso transferido por tipo.
// Uso: node scripts/medir.mjs /restaurante/ [/otica/]   (com `serve out` rodando na porta 4173)
import { chromium } from "@playwright/test";

const navegador = await chromium.launch();
for (const rota of process.argv.slice(2)) {
  const pagina = await navegador.newPage({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 3, isMobile: true, hasTouch: true });
  const cdp = await pagina.context().newCDPSession(pagina);
  await cdp.send("Network.enable");
  const tipos = {};
  const pesos = {};
  cdp.on("Network.responseReceived", (e) => (tipos[e.requestId] = e.type));
  cdp.on("Network.loadingFinished", (e) => (pesos[tipos[e.requestId]] = (pesos[tipos[e.requestId]] ?? 0) + e.encodedDataLength));
  await pagina.goto(`http://localhost:4173${rota}`, { waitUntil: "networkidle" });
  const kb = Object.fromEntries(Object.entries(pesos).map(([t, b]) => [t, +(b / 1024).toFixed(1)]));
  console.log(rota, { ...kb, total: +(Object.values(pesos).reduce((a, b) => a + b, 0) / 1024).toFixed(1) });
  await pagina.close();
}
await navegador.close();
