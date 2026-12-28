import type { Metadata, Viewport } from "next";
import { Young_Serif, Hanken_Grotesk } from "next/font/google";
import "./estilo.css";

const titulo = Young_Serif({ subsets: ["latin"], weight: "400", variable: "--fonte-titulo" });
const texto = Hanken_Grotesk({ subsets: ["latin"], variable: "--fonte-texto" });

export const metadata: Metadata = {
  title: { default: "Casco | Óculos em tons de tartaruga", template: "%s | Casco" },
  description: "Armações de grau e de sol em tons de tartaruga, com a lente no seu grau. Projeto conceito.",
};

export const viewport: Viewport = { themeColor: "#e6a83a" };

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR" className={`${titulo.variable} ${texto.variable}`}>
      <body className="flex min-h-dvh flex-col">
        {children}
        <footer className="mt-auto bg-mel px-4 py-14 md:flex md:items-end md:justify-between md:gap-8 lg:gap-12 lg:px-12 lg:py-20">
          <div>
            <p className="titulo text-4xl lg:text-6xl">Casco</p>
            <p className="mt-5 max-w-prose text-lg">
              Projeto conceito. A loja não existe: nada é vendido, e as fotos são de bancos de imagem livres.
            </p>
          </div>
          <a
            href="/otica-casco/#armacoes"
            className="mt-8 inline-flex min-h-14 shrink-0 items-center rounded-full bg-cafe px-8 text-lg font-bold text-white transition-colors hover:bg-tartaruga md:mt-0"
          >
            Escolher a minha
          </a>
        </footer>
      </body>
    </html>
  );
}
