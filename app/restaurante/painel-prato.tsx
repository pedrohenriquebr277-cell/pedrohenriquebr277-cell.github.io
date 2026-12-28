"use client";

import { useSearchParams } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { cardapio, dietas, type Prato } from "./cardapio";
import { MarcaDieta } from "./marca-dieta";

const pratos = new Map(cardapio.flatMap((c) => c.pratos).map((p) => [p.slug, p]));

// O clique pode chegar antes de o painel acompanhar o endereço; até lá, o link navega de verdade.
let painelPronto = false;

/** Abre o prato sem recarregar a página. Sem JavaScript pronto, o link comum leva ao mesmo endereço. */
export function abrirPrato(e: React.MouseEvent<HTMLAnchorElement>) {
  if (!painelPronto || e.ctrlKey || e.metaKey || e.shiftKey) return;
  e.preventDefault();
  history.pushState({ abertoNaLista: true }, "", e.currentTarget.href);
}

/** O prato aberto mora no endereço (?prato=): o botão Voltar do celular fecha o painel em vez de sair do cardápio. */
export function PainelPrato() {
  const prato = pratos.get(useSearchParams().get("prato") ?? "");
  // Guarda o último prato para o painel não esvaziar durante a animação de saída.
  const [exibido, setExibido] = useState<Prato>();
  if (prato && prato !== exibido) setExibido(prato);

  const painel = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    painelPronto = true;
  }, []);

  useEffect(() => {
    if (prato) painel.current?.showModal();
    else painel.current?.close();
  }, [prato]);

  function fechar() {
    if (history.state?.abertoNaLista) history.back();
    // Chegou por link direto: não há cardápio para onde voltar no histórico, então só limpa o endereço.
    else history.replaceState(null, "", location.pathname);
  }

  return (
    <dialog
      ref={painel}
      aria-labelledby="painel-nome"
      onCancel={(e) => {
        e.preventDefault();
        fechar();
      }}
      onClick={(e) => e.target === e.currentTarget && fechar()}
      className="painel m-0 mt-auto max-h-[92dvh] w-full max-w-none overflow-y-auto overscroll-contain bg-esmalte text-anil sm:m-auto sm:max-w-[60rem]"
    >
      {exibido && (
        <div className="sm:grid sm:grid-cols-2">
          <img
            key={exibido.slug}
            src={`/restaurante/${exibido.slug}-g.avif`}
            alt={`Foto do prato: ${exibido.nome}`}
            width={960}
            height={720}
            className={`aspect-[4/3] w-full bg-nevoa object-cover sm:aspect-auto sm:h-full ${exibido.esgotado ? "grayscale" : ""}`}
          />
          <div className="flex flex-col p-5 pb-0 sm:p-8 sm:pb-0">
            {exibido.esgotado && <strong className="mb-3 inline-block bg-anil px-2 py-0.5 text-esmalte">Esgotado hoje</strong>}
            <h2 id="painel-nome" className="text-4xl leading-[0.95] font-bold tracking-tight">
              {exibido.nome}
            </h2>
            <p className="mt-2 flex items-baseline gap-3 font-titulo text-2xl font-semibold">
              <span className="tabular-nums">R$ {exibido.preco}</span>
              <span className="font-texto text-base font-normal">{exibido.porcao}</span>
            </p>
            <p className="mt-4 text-lg leading-snug font-bold">{exibido.descricao}</p>
            <p className="mt-2 text-lg leading-snug">{exibido.detalhe}</p>
            <h3 className="mt-6 text-xl font-semibold">Alérgenos</h3>
            <p className="text-lg">
              {exibido.alergenos.length ? `Contém ${exibido.alergenos.join(", ").toLowerCase()}.` : "Nenhum dos principais."}
            </p>
            {exibido.dietas.length > 0 && (
              <ul className="mt-4 flex flex-wrap gap-x-5 gap-y-1">
                {exibido.dietas.map((d) => (
                  <li key={d} className="flex items-center gap-1.5">
                    <MarcaDieta dieta={d} />
                    {dietas[d]}
                  </li>
                ))}
              </ul>
            )}
            <div className="sticky bottom-0 mt-auto bg-esmalte pt-6 pb-5 sm:pb-8">
              <button
                type="button"
                onClick={fechar}
                className="h-12 w-full cursor-pointer bg-cobalto px-6 font-titulo text-lg font-semibold text-esmalte hover:bg-anil"
              >
                Voltar ao cardápio
              </button>
            </div>
          </div>
        </div>
      )}
    </dialog>
  );
}
