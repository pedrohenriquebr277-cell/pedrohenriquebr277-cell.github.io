"use client";

import { useState } from "react";
import { faixaDe, larguraTotal, lentes, reais, type Modelo } from "./catalogo";
import { BotaoSacola, Opcao } from "./controles";

/** Nome, preço, tamanho e lente de uma armação. O fundo vem de `className`; a barra de compra do celular usa o mesmo. */
export function Compra({ modelo, className }: { modelo: Modelo; className: string }) {
  const [tamanho, setTamanho] = useState(modelo.tamanhos[0]);
  const [opcao, setOpcao] = useState(lentes[modelo.uso][0]);
  const preco = modelo.preco + opcao.soma;

  return (
    <div className={className}>
      {/* Em tela larga e alta, acompanha a leitura das medidas. Mais baixa, cortaria o botão. */}
      <div className="bg-inherit [@media(min-width:64rem)_and_(min-height:54rem)]:sticky [@media(min-width:64rem)_and_(min-height:54rem)]:top-8">
        <h1 className="titulo text-5xl lg:text-6xl">{modelo.nome}</h1>
        <p className="mt-4 max-w-[40ch] text-lg">{modelo.descricao}</p>
        <p className="mt-5 flex flex-wrap items-baseline gap-x-3">
          <span className="text-3xl font-bold">{reais(preco)}</span>
          <span>ou 10x de {reais(preco / 10)} sem juros</span>
        </p>

        <fieldset className="mt-7">
          <legend className="mb-2 font-bold">Tamanho</legend>
          <div className="grid gap-2">
            {modelo.tamanhos.map((t) => (
              <Opcao
                key={t.lente}
                grupo="tamanho"
                marcada={t === tamanho}
                aoMarcar={() => setTamanho(t)}
                nome={faixaDe(modelo, t)}
                nota={`${larguraTotal(modelo, t)} mm de largura`}
                valor={t.esgotado ? "esgotado" : `${t.lente}-${t.ponte}-${t.haste}`}
              />
            ))}
          </div>
        </fieldset>
        <fieldset className="mt-6">
          <legend className="mb-2 font-bold">Lente</legend>
          <div className="grid gap-2">
            {lentes[modelo.uso].map((l) => (
              <Opcao
                key={l.id}
                grupo="lente"
                marcada={l === opcao}
                aoMarcar={() => setOpcao(l)}
                nome={l.nome}
                nota={l.nota}
                valor={l.soma ? `+ ${reais(l.soma)}` : "incluída"}
              />
            ))}
          </div>
        </fieldset>

        <div className="sticky bottom-0 mt-4 bg-inherit py-4 lg:static">
          <BotaoSacola
            key={`${tamanho.lente}${opcao.id}`}
            loja={modelo.loja}
            item={{ modelo: modelo.slug, lente: tamanho.lente, opcao: opcao.id, qtd: 1 }}
            disponivel={!tamanho.esgotado}
          />
        </div>
      </div>
    </div>
  );
}
