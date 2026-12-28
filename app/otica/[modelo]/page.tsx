import type { Metadata } from "next";
import { achar, daLoja } from "../../_loja/catalogo";
import { Compra } from "../../_loja/compra";
import { Medidas } from "../../_loja/medidas";
import { FotoPeca } from "../../_loja/pecas";
import { Armacoes } from "../armacoes";
import { Cabecalho } from "../cabecalho";

type Props = { params: Promise<{ modelo: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => daLoja("otica").map((m) => ({ modelo: m.slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { nome, alt, descricao } = achar((await params).modelo);
  return { title: nome, description: `${alt}. ${descricao} Projeto conceito.` };
}

export default async function Page({ params }: Props) {
  const modelo = achar((await params).modelo);
  const outras = daLoja("otica").filter((m) => m !== modelo);
  return (
    <>
      <Cabecalho />
      <main>
        <div className="lg:grid lg:grid-cols-[1fr_min(40%,36rem)] lg:grid-rows-[auto_1fr]">
          <FotoPeca modelo={modelo} prioridade tamanhos="(min-width: 64rem) 62vw, 100vw" className="aspect-4/3 w-full object-cover" />
          {/* O mesmo painel da abertura: no celular, sobe sobre a foto; na tela larga, ocupa a lateral inteira. */}
          <Compra
            modelo={modelo}
            className="relative bg-petroleo px-4 pt-2 pb-4 text-white before:absolute before:bottom-full before:left-0 before:h-10 before:w-[calc(100%-2.5rem)] before:bg-petroleo lg:row-span-2 lg:px-12 lg:py-14 lg:before:hidden"
          />
          <Medidas modelo={modelo} className="px-4 py-14 lg:px-16 lg:py-20" />
        </div>
        <section aria-labelledby="t-outras" className="bg-nevoa py-14 lg:py-24">
          <h2 id="t-outras" className="titulo px-4 text-4xl lg:px-16 lg:text-5xl">
            Outras armações
          </h2>
          <Armacoes slugs={outras.map((m) => m.slug)} />
        </section>
      </main>
    </>
  );
}
