"use client";

import { reais, type Loja } from "./catalogo";
import { botao } from "./controles";
import { LinhaPedido } from "./linha-pedido";
import { chaveDe, detalhar, FRETE_GRATIS, MAXIMO, mudarQtd, subtotalDe, useSacola } from "./sacola";

export function ListaSacola({ loja }: { loja: Loja }) {
  const itens = useSacola(loja);
  if (!itens) return <p className="mt-6 text-lg">Abrindo a sacola…</p>;
  if (itens.length === 0) return <SacolaVazia loja={loja} />;

  const subtotal = subtotalDe(itens.flatMap((i) => detalhar(loja, i) ?? []));
  const quantidade =
    "grid size-11 cursor-pointer place-items-center rounded-botao border-2 border-current/55 text-xl font-bold hover:border-current disabled:cursor-not-allowed disabled:opacity-40";

  return (
    <div className="mt-8 grid gap-10 lg:grid-cols-[1fr_22rem] lg:gap-16">
      <ul>
        {itens.map((item) => {
          const linha = detalhar(loja, item)!;
          const { nome } = linha.modelo;
          return (
            <LinhaPedido key={chaveDe(item)} linha={linha}>
              <div className="mt-2 flex flex-wrap items-center gap-x-3">
                <button
                  type="button"
                  aria-label={`Tirar um par de ${nome}`}
                  disabled={item.qtd === 1}
                  onClick={() => mudarQtd(loja, item, item.qtd - 1)}
                  className={quantidade}
                >
                  −
                </button>
                <span aria-live="polite" className="min-w-5 text-center font-bold">
                  {item.qtd}
                  <span className="sr-only">{item.qtd === 1 ? " par" : " pares"}</span>
                </span>
                <button
                  type="button"
                  aria-label={`Pôr mais um par de ${nome}`}
                  disabled={item.qtd >= MAXIMO}
                  onClick={() => mudarQtd(loja, item, item.qtd + 1)}
                  className={quantidade}
                >
                  +
                </button>
                <button
                  type="button"
                  aria-label={`Remover ${nome}`}
                  onClick={() => mudarQtd(loja, item, 0)}
                  className="h-11 cursor-pointer min-[24rem]:ml-auto font-bold underline underline-offset-4"
                >
                  Remover
                </button>
              </div>
            </LinhaPedido>
          );
        })}
      </ul>

      <section aria-label="Resumo" className="self-start text-lg lg:sticky lg:top-8">
        <p className="flex items-baseline justify-between border-t border-current/25 py-3">
          Subtotal <strong className="text-2xl">{reais(subtotal)}</strong>
        </p>
        <p>
          {subtotal >= FRETE_GRATIS
            ? "Frete padrão grátis neste pedido."
            : `Faltam ${reais(FRETE_GRATIS - subtotal)} para o frete padrão sair de graça.`}
        </p>
        <a href={`/${loja}/checkout/`} className={`${botao} mt-5`}>
          Fechar pedido
        </a>
        <a href={`/${loja}/#armacoes`} className="mt-2 flex h-11 items-center justify-center font-bold underline underline-offset-4">
          Ver mais armações
        </a>
      </section>
    </div>
  );
}

export function SacolaVazia({ loja }: { loja: Loja }) {
  return (
    <div className="mt-6">
      <p className="max-w-prose text-lg">Nada aqui ainda. O que você puser na sacola fica guardado neste navegador.</p>
      <a href={`/${loja}/#armacoes`} className={`${botao} mt-6 w-fit`}>
        Ver armações
      </a>
    </div>
  );
}
