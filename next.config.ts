import type { NextConfig } from "next";

const config: NextConfig = {
  output: "export",
  // Cada rota vira pasta/index.html, servida por qualquer hospedagem estática.
  trailingSlash: true,
  // Cada site tem o próprio layout raiz; a página 404 precisa ser global.
  experimental: { globalNotFound: true },
  // Sem servidor não há otimizador: as fotos já são salvas em AVIF no tamanho de uso.
  images: { unoptimized: true },
};

export default config;
