"use client";

import { reais } from "../catalogo";
import { LinhaPedido } from "../linha-pedido";
import { chaveDe, detalhar, FRETE_GRATIS, MAXIMO, mudarQtd, subtotalDe, useSacola } from "../sacola";

export function ListaSacola() {
  const itens = useSacola();
  if (!itens) return <p className="mt-6 text-lg">Abrindo a sacola…</p>;
  if (itens.length === 0) return <SacolaVazia />;

  const subtotal = subtotalDe(itens.flatMap((i) => detalhar(i) ?? []));
  const botao =
    "grid size-11 cursor-pointer place-items-center rounded-placa border-2 border-vinho text-xl font-bold hover:bg-rosa disabled:cursor-not-allowed disabled:opacity-40";

  return (
    <div className="mt-8 grid gap-10 lg:grid-cols-[1fr_22rem] lg:gap-16">
      <ul>
        {itens.map((item) => {
          const linha = detalhar(item)!;
          const { nome } = linha.modelo;
          return (
            <LinhaPedido key={chaveDe(item)} linha={linha}>
              <div className="mt-2 flex items-center gap-3">
                <button
                  type="button"
                  aria-label={`Tirar um par de ${nome}`}
                  disabled={item.qtd === 1}
                  onClick={() => mudarQtd(item, item.qtd - 1)}
                  className={botao}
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
                  onClick={() => mudarQtd(item, item.qtd + 1)}
                  className={botao}
                >
                  +
                </button>
                <button
                  type="button"
                  aria-label={`Remover ${nome}`}
                  onClick={() => mudarQtd(item, 0)}
                  className="ml-auto h-11 cursor-pointer font-semibold underline underline-offset-4"
                >
                  Remover
                </button>
              </div>
            </LinhaPedido>
          );
        })}
      </ul>

      <section aria-label="Resumo" className="self-start text-lg lg:sticky lg:top-8">
        <p className="flex justify-between border-t-2 border-vinho/20 py-3">
          Subtotal <strong className="text-2xl">{reais(subtotal)}</strong>
        </p>
        <p>
          {subtotal >= FRETE_GRATIS
            ? "Frete padrão grátis neste pedido."
            : `Faltam ${reais(FRETE_GRATIS - subtotal)} para o frete padrão sair de graça.`}
        </p>
        <a
          href="/otica/checkout/"
          className="mt-5 flex h-13 items-center justify-center rounded-placa bg-vinho px-6 font-bold text-cal hover:bg-verde"
        >
          Fechar pedido
        </a>
        <a href="/otica/#vitrine" className="mt-2 flex h-11 items-center justify-center font-semibold underline underline-offset-4">
          Voltar à vitrine
        </a>
      </section>
    </div>
  );
}

export function SacolaVazia() {
  return (
    <div className="mt-6">
      <p className="max-w-prose text-lg">Nada aqui ainda. O que você puser na sacola fica guardado neste navegador.</p>
      <a
        href="/otica/#vitrine"
        className="mt-5 inline-flex h-13 items-center rounded-placa bg-vinho px-6 text-lg font-bold text-cal hover:bg-verde"
      >
        Ver a vitrine
      </a>
    </div>
  );
}
