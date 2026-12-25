// Fotografa a primeira tela de cada site de app/(inicio)/sites.ts para a página inicial.
// Uso: node scripts/telas.mjs   (com `serve out` rodando na porta 4173)
import { mkdirSync } from "node:fs";
import { chromium } from "@playwright/test";
import sharp from "sharp";
import { sites } from "../app/(inicio)/sites.ts";

mkdirSync("public/inicio", { recursive: true });
const navegador = await chromium.launch();
for (const { rota } of sites) {
  const pagina = await navegador.newPage({ viewport: { width: 390, height: 720 }, deviceScaleFactor: 2, reducedMotion: "reduce" });
  await pagina.goto(`http://localhost:4173${rota}`, { waitUntil: "networkidle" });
  await sharp(await pagina.screenshot())
    .resize(680)
    .avif({ quality: 50 })
    .toFile(`public/inicio/${rota.replaceAll("/", "")}.avif`);
  await pagina.close();
}
await navegador.close();
