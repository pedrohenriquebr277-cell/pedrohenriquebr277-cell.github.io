"use client";

import { useSacola } from "./sacola";

export function Cabecalho() {
  const pares = useSacola()?.reduce((soma, i) => soma + i.qtd, 0) ?? 0;
  return (
    <header className="relative z-10 flex items-center justify-between gap-4 border-b-8 border-vinho bg-rosa px-4 lg:px-10">
      <a href="/otica/" className="py-3 font-letreiro text-[1.75rem] leading-none lg:py-5 lg:text-4xl">
        Vista Grossa
      </a>
      <nav aria-label="Principal" className="flex items-center gap-1 font-semibold lg:gap-6">
        <a href="/otica/#vitrine" className="hidden h-11 items-center px-2 underline-offset-4 hover:underline sm:flex">
          Vitrine
        </a>
        <a href="/otica/#medir" className="hidden h-11 items-center px-2 underline-offset-4 hover:underline sm:flex">
          Como medir
        </a>
        <a href="/otica/sacola/" className="flex h-11 items-center gap-2 rounded-placa bg-vinho px-4 text-cal hover:bg-verde">
          Sacola
          <span className="tabular-nums">
            {pares}
            <span className="sr-only">{pares === 1 ? " par" : " pares"}</span>
          </span>
        </a>
      </nav>
    </header>
  );
}
