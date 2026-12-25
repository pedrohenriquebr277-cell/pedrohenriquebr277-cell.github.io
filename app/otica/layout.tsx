import type { Metadata, Viewport } from "next";
import { Schibsted_Grotesk, Shrikhand } from "next/font/google";
import "./estilo.css";

const letreiro = Shrikhand({ subsets: ["latin"], weight: "400", variable: "--fonte-letreiro" });
const texto = Schibsted_Grotesk({ subsets: ["latin"], variable: "--fonte-texto" });

export const metadata: Metadata = {
  title: { default: "Vista Grossa | Óculos de acetato grosso", template: "%s | Vista Grossa" },
  description:
    "Armações de acetato grosso desenhadas em milímetros, na mesma escala, para você saber se serve antes de comprar. Projeto conceito.",
};

export const viewport: Viewport = { themeColor: "#f3a6b8" };

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR" className={`${letreiro.variable} ${texto.variable}`}>
      <head>
        {/* Embutida no HTML: na folha externa, o navegador às vezes revela a página antes de ler a regra e aborta a transição. */}
        <style>{"@media (prefers-reduced-motion: no-preference) { @view-transition { navigation: auto } }"}</style>
      </head>
      <body className="flex min-h-dvh flex-col">
        {children}
        <footer className="mt-auto bg-vinho px-4 py-10 text-cal lg:px-10">
          <p className="font-letreiro text-2xl">Vista Grossa</p>
          <p className="mt-3 max-w-prose">
            Projeto conceito. A loja não existe: nada é vendido, cobrado ou enviado. As armações são desenhos feitos a partir das medidas do
            catálogo, e o retrato é de banco de imagem livre.
          </p>
        </footer>
      </body>
    </html>
  );
}
