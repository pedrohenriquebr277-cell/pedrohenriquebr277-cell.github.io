import type { Metadata } from "next";
import { Suspense } from "react";
import { Cabecalho } from "../cabecalho";
import { modelos } from "../catalogo";
import { Produto, ProdutoDoEndereco } from "./produto";

type Props = { params: Promise<{ modelo: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => modelos.map((m) => ({ modelo: m.slug }));

const achar = async ({ params }: Props) => {
  const { modelo } = await params;
  return modelos.find((m) => m.slug === modelo)!;
};

export async function generateMetadata(props: Props): Promise<Metadata> {
  const modelo = await achar(props);
  return {
    title: `${modelo.nome}, armação de acetato`,
    description: `${modelo.descricao} Veja as medidas em milímetros. Projeto conceito.`,
  };
}

export default async function Page(props: Props) {
  const modelo = await achar(props);
  return (
    <>
      <Cabecalho />
      <main>
        {/* O HTML estático traz a primeira variação; a cor e o tamanho do endereço entram no navegador. */}
        <Suspense fallback={<Produto modelo={modelo} />}>
          <ProdutoDoEndereco modelo={modelo} />
        </Suspense>
      </main>
    </>
  );
}
