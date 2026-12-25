import type { Metadata, Viewport } from "next";
import { Atkinson_Hyperlegible_Next, League_Spartan } from "next/font/google";
import "./estilo.css";

const titulo = League_Spartan({ subsets: ["latin"], variable: "--fonte-titulo" });
const texto = Atkinson_Hyperlegible_Next({ subsets: ["latin"], variable: "--fonte-texto", adjustFontFallback: false });

export const metadata: Metadata = {
  title: "Cardápio | Sarnambi, cozinha de beira-mar",
  description: "Cardápio do Sarnambi: peixes, frutos do mar, brasa e horta, com preço, porção e alérgenos de cada prato. Projeto conceito.",
};

export const viewport: Viewport = { themeColor: "#0e2174" };

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR" className={`${titulo.variable} ${texto.variable}`}>
      <body>{children}</body>
    </html>
  );
}
