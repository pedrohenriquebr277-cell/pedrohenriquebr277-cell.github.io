import vitals from "eslint-config-next/core-web-vitals";
import typescript from "eslint-config-next/typescript";

const config = [
  { ignores: [".next/", "out/", "next-env.d.ts", ".impeccable/", "playwright-report/", "test-results/"] },
  ...vitals,
  ...typescript,
  // Exportação estática sem otimizador: <img> com AVIF já dimensionado é o caminho certo aqui.
  // Navegação entre páginas é do navegador: mais leve que o roteador e dá View Transitions nativas.
  {
    rules: {
      "@next/next/no-img-element": "off",
      "@next/next/no-html-link-for-pages": "off",
    },
  },
];

export default config;
