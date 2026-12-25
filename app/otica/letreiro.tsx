"use client";

import { useState } from "react";
import { lentes, modelos, reais } from "./catalogo";
import { BotaoSacola, EscolhaCor } from "./controles";
import { Armacao } from "./oculos";

const [modelo] = modelos;
const [tamanho] = modelo.tamanhos;

/** O óculos pendurado na fachada é um produto do catálogo: troca de acetato e vai para a sacola ali mesmo. */
export function Letreiro() {
  const [cor, setCor] = useState(modelo.cores[0]);
  return (
    <section
      aria-label="Modelo na placa"
      className="flex min-h-[calc(100svh-3.75rem)] flex-col overflow-x-clip lg:min-h-[calc(100svh-5.25rem)]"
    >
      <div className="letreiro pendurado relative mx-auto w-full max-w-[min(68rem,105svh)] shrink-0 pt-8 text-[1.6vw] lg:pt-10">
        <span aria-hidden="true" className="absolute -top-6 left-[18%] h-1/2 w-1 lg:w-2 bg-vinho" />
        <span aria-hidden="true" className="absolute -top-6 right-[18%] h-1/2 w-1 lg:w-2 bg-vinho" />
        <svg
          viewBox="-74 -32 148 61"
          role="img"
          aria-label={`Armação ${modelo.nome} em tamanho de placa, com um par de olhos atrás das lentes`}
          className="relative block w-full"
        >
          <Armacao
            modelo={modelo}
            tamanho={tamanho}
            cor={cor}
            atras={<image href="/otica/olhos.avif" x="-65" y="-27" width="130" height="54" />}
          />
        </svg>
      </div>

      <div className="relative mt-5 flex grow bg-vinho text-cal lg:mt-8">
        <div className="mx-auto grid w-full max-w-[90rem] content-center gap-6 px-4 py-6 lg:grid-cols-[1fr_24rem] lg:items-end lg:gap-16 lg:px-10 lg:py-8">
          <div>
            <h1 className="text-4xl lg:text-6xl">Óculos de acetato grosso, medidos em milímetros</h1>
            <p className="mt-4 max-w-[46ch] text-lg">
              Toda armação da loja está desenhada na mesma escala. Compare com um cartão de banco e saiba se serve antes de comprar.
            </p>
          </div>
          <div>
            <p className="mb-4 flex items-baseline justify-between gap-4">
              <a href={`/otica/${modelo.slug}/`} className="font-letreiro text-3xl underline decoration-2 underline-offset-4">
                {modelo.nome}
              </a>
              <span className="text-2xl font-bold">{reais(modelo.preco)}</span>
            </p>
            <EscolhaCor cores={modelo.cores} cor={cor} aoMudar={setCor} />
            <div className="mt-4">
              <BotaoSacola
                item={{ modelo: modelo.slug, cor, lente: tamanho.lente, opcao: lentes[modelo.uso][0].id, qtd: 1 }}
                className="bg-rosa text-vinho hover:bg-cal"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
