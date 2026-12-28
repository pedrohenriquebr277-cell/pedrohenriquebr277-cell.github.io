import type { Metadata } from "next";
import { ListaSacola } from "../../_loja/lista-sacola";
import { Cabecalho } from "../cabecalho";

export const metadata: Metadata = {
  title: "Sacola",
  description: "Confira os óculos escolhidos na Vista Grossa. Projeto conceito.",
  robots: { index: false },
};

export default function Page() {
  return (
    <>
      <Cabecalho />
      <main className="px-4 py-10 lg:px-16 lg:py-16">
        <div className="mx-auto max-w-[76rem]">
          <h1 className="titulo text-5xl lg:text-6xl">Sacola</h1>
          <ListaSacola loja="otica" />
        </div>
      </main>
    </>
  );
}
