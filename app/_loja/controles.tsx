"use client";

import { useState } from "react";
import type { Loja } from "./catalogo";
import { adicionar, useSacola, type Item } from "./sacola";

export const botao =
  "flex min-h-13 cursor-pointer items-center justify-center rounded-botao bg-acao px-7 text-lg font-bold text-sobre-acao transition-colors enabled:hover:bg-acao-viva [a]:hover:bg-acao-viva disabled:cursor-not-allowed disabled:opacity-60";

export function LinkSacola({ loja, className }: { loja: Loja; className: string }) {
  const pares = useSacola(loja)?.reduce((soma, i) => soma + i.qtd, 0) ?? 0;
  return (
    <a href={`/${loja}/sacola/`} className={className}>
      Sacola{" "}
      <span className="tabular-nums">
        {pares}
        <span className="sr-only">{pares === 1 ? " par" : " pares"}</span>
      </span>
    </a>
  );
}

type PropsOpcao = { grupo: string; marcada: boolean; aoMarcar: () => void; nome: string; nota: string; valor?: string };

/** Linha de escolha única: tamanho, lente, frete e pagamento. */
export function Opcao({ grupo, marcada, aoMarcar, nome, nota, valor }: PropsOpcao) {
  return (
    <label className="flex cursor-pointer items-center justify-between gap-3 rounded-caixa border-2 border-current/55 px-4 py-2.5 hover:border-current has-checked:border-escolha has-checked:bg-escolha has-checked:text-sobre-escolha has-focus-visible:outline-3 has-focus-visible:outline-offset-2">
      <input type="radio" name={grupo} checked={marcada} onChange={aoMarcar} className="sr-only" />
      <span>
        <span className="block font-bold">{nome}</span>
        {nota}
      </span>
      <span className="shrink-0 text-right">{valor}</span>
    </label>
  );
}

export function BotaoSacola({ loja, item, disponivel }: { loja: Loja; item: Item; disponivel: boolean }) {
  const [aviso, setAviso] = useState<"posto" | "bloqueado">();
  return (
    <>
      <button
        type="button"
        disabled={!disponivel}
        onClick={() => setAviso(adicionar(loja, item) ? "posto" : "bloqueado")}
        className={`${botao} w-full`}
      >
        {disponivel ? "Pôr na sacola" : "Esgotado neste tamanho"}
      </button>
      <p role="status" className={aviso ? "mt-2 flex flex-wrap items-center gap-x-3" : "sr-only"}>
        {aviso === "posto" && (
          <>
            Está na sacola.
            <a href={`/${loja}/sacola/`} className="py-2.5 font-bold underline underline-offset-4">
              Ver a sacola
            </a>
          </>
        )}
        {aviso === "bloqueado" && "Seu navegador bloqueou o armazenamento. Libere os dados deste site para usar a sacola."}
      </p>
    </>
  );
}
