import vitals from "eslint-config-next/core-web-vitals";
import typescript from "eslint-config-next/typescript";

const config = [
  { ignores: [".next/", "out/", "next-env.d.ts", ".impeccable/", "playwright-report/", "test-results/"] },
  ...vitals,
  ...typescript,
  // Exportação estática sem otimizador: <img> com AVIF já dimensionado é o caminho certo aqui.
  { rules: { "@next/next/no-img-element": "off" } },
];

export default config;
