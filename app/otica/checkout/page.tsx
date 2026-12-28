import type { Metadata } from "next";
import { Checkout } from "../../_loja/checkout";
import { Cabecalho } from "../cabecalho";

export const metadata: Metadata = {
  title: "Fechar pedido",
  description: "Checkout simulado da Vista Grossa, sem cobrança. Projeto conceito.",
  robots: { index: false },
};

export default function Page() {
  return (
    <>
      <Cabecalho />
      <main className="px-4 py-10 lg:px-16 lg:py-16">
        <div className="mx-auto max-w-[76rem]">
          <Checkout loja="otica" />
        </div>
      </main>
    </>
  );
}
