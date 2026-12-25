// Lighthouse mobile no build de produção, com `serve out` rodando na porta 4173.
// Uso: node scripts/lighthouse.mjs /restaurante/ [/otica/]
import { chromium } from "@playwright/test";
import lighthouse from "lighthouse";

const porta = 9333;
const navegador = await chromium.launch({ args: [`--remote-debugging-port=${porta}`] });
for (const rota of process.argv.slice(2)) {
  const { lhr } = await lighthouse(`http://localhost:4173${rota}`, { port: porta, logLevel: "error" });
  const notas = Object.values(lhr.categories).map((c) => `${c.title}: ${Math.round(c.score * 100)}`);
  console.log(
    rota,
    notas.join(" | "),
    "| LCP",
    lhr.audits["largest-contentful-paint"].displayValue,
    "| CLS",
    lhr.audits["cumulative-layout-shift"].displayValue,
    "| TBT",
    lhr.audits["total-blocking-time"].displayValue,
  );
  for (const a of Object.values(lhr.audits))
    if (a.score !== null && a.score < 0.9 && a.scoreDisplayMode !== "informative") console.log("  -", a.id, a.score, a.displayValue ?? "");
}
await navegador.close();
