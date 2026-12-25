import type { Metadata } from "next";
import "./estilo.css";

export const metadata: Metadata = {
  title: "Sites conceito",
  description: "Portfólio de sites conceito: marcas fictícias, interfaces que funcionam de verdade.",
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  );
}
