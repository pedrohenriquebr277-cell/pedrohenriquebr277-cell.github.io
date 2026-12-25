import type { Metadata } from "next";
import { Familjen_Grotesk } from "next/font/google";
import "./estilo.css";

const texto = Familjen_Grotesk({ subsets: ["latin"], variable: "--fonte-texto" });

export const metadata: Metadata = {
  title: "Sites conceito",
  description: "Portfólio de sites conceito: marcas inventadas, interfaces que funcionam de verdade.",
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR" className={texto.variable}>
      <body>{children}</body>
    </html>
  );
}
