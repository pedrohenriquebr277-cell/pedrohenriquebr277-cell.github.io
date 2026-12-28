import type { Metadata } from "next";
import { achar, daLoja } from "../../_loja/catalogo";
import { Compra } from "../../_loja/compra";
import { Medidas } from "../../_loja/medidas";
import { FotoPeca } from "../../_loja/pecas";
import { Armacoes } from "../armacoes";
import { Cabecalho } from "../cabecalho";

type Props = { params: Promise<{ modelo: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => daLoja("otica-casco").map((m) => ({ modelo: m.slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { nome, alt, descricao } = achar((await params).modelo);
  return { title: nome, description: `${alt}. ${descricao} Projeto conceito.` };
}

export default async function Page({ params }: Props) {
  const modelo = achar((await params).modelo);
  return (
    <>
      <Cabecalho />
      <main>
        <div className="flex flex-col lg:grid lg:grid-cols-[5fr_6fr] lg:grid-rows-[auto_1fr]">
          <FotoPeca
            modelo={modelo}
            prioridade
            tamanhos="(min-width: 64rem) 55vw, 100vw"
            className="aspect-4/3 w-full object-cover lg:order-2"
          />
          <Compra modelo={modelo} className="bg-mel px-4 pt-8 pb-4 lg:order-1 lg:row-span-2 lg:px-12 lg:py-14" />
          <Medidas modelo={modelo} className="px-4 py-14 lg:order-3 lg:px-12 lg:py-20" />
        </div>
        <section aria-labelledby="t-outras" className="pb-20 lg:px-12 lg:pt-10 lg:pb-32">
          <h2 id="t-outras" className="titulo px-4 pb-8 text-[2.6rem] lg:px-0 lg:pb-12 lg:text-5xl">
            Do mesmo casco
          </h2>
          <Armacoes menos={modelo} />
        </section>
      </main>
    </>
  );
}
