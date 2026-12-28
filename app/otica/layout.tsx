import type { Metadata, Viewport } from "next";
import { Gabarito, Figtree } from "next/font/google";
import "./estilo.css";

const titulo = Gabarito({ subsets: ["latin"], variable: "--fonte-titulo" });
const texto = Figtree({ subsets: ["latin"], variable: "--fonte-texto" });

export const metadata: Metadata = {
  title: { default: "Vista Grossa | Óculos de grau e de sol", template: "%s | Vista Grossa" },
  description: "Armações de grau e de sol com a lente já montada na sua receita. Projeto conceito.",
};

export const viewport: Viewport = { themeColor: "#14343b" };

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR" className={`${titulo.variable} ${texto.variable}`}>
      <body className="flex min-h-dvh flex-col">
        {children}
        <footer className="mt-auto bg-fundo px-4 py-8 text-white lg:px-16">
          Projeto conceito. A Vista Grossa não existe: nada é vendido, e as fotos são de bancos de imagem livres.
        </footer>
      </body>
    </html>
  );
}
