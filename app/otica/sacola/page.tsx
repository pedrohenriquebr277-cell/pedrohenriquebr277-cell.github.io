import type { Metadata } from "next";
import { Cabecalho } from "../cabecalho";
import { ListaSacola } from "./lista-sacola";

export const metadata: Metadata = {
  title: "Sacola",
  description: "Confira os óculos escolhidos na Vista Grossa. Projeto conceito.",
  robots: { index: false },
};

export default function Page() {
  return (
    <>
      <Cabecalho />
      <main className="grow bg-cal px-4 py-10 lg:px-10 lg:py-16">
        <div className="mx-auto max-w-[72rem]">
          <h1 className="text-5xl lg:text-6xl">Sacola</h1>
          <ListaSacola />
        </div>
      </main>
    </>
  );
}
