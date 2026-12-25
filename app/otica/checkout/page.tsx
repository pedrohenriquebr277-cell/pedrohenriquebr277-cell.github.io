import type { Metadata } from "next";
import { Cabecalho } from "../cabecalho";
import { Checkout } from "./checkout";

export const metadata: Metadata = {
  title: "Fechar pedido",
  description: "Checkout simulado da Vista Grossa, sem cobrança. Projeto conceito.",
  robots: { index: false },
};

export default function Page() {
  return (
    <>
      <Cabecalho />
      <main className="grow bg-cal px-4 py-10 lg:px-10 lg:py-16">
        <div className="mx-auto max-w-[72rem]">
          <Checkout />
        </div>
      </main>
    </>
  );
}
