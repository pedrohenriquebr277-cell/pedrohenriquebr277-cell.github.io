"use client";

import { useSearchParams } from "next/navigation";
import { useState } from "react";
import { acetatos, faixaDe, faixas, larguraTotal, lentes, reais, temEstoque, type Cor, type Modelo } from "../catalogo";
import { BotaoSacola, EscolhaCor, ficha, Opcao } from "../controles";
import { Medidas } from "../medidas";
import { Armacao, Oculos } from "../oculos";

const vistas = { frente: "Frente", rosto: "No rosto", medidas: "Medidas" };
type Vista = keyof typeof vistas;

export function ProdutoDoEndereco({ modelo }: { modelo: Modelo }) {
  const endereco = useSearchParams();
  return <Produto modelo={modelo} corInicial={endereco.get("cor")} lenteInicial={Number(endereco.get("lente"))} />;
}

export function Produto({ modelo, corInicial, lenteInicial }: { modelo: Modelo; corInicial?: string | null; lenteInicial?: number }) {
  const [cor, setCor] = useState<Cor>(modelo.cores.find((c) => c === corInicial) ?? modelo.cores[0]);
  const [tamanho, setTamanho] = useState(modelo.tamanhos.find((t) => t.lente === lenteInicial) ?? modelo.tamanhos[0]);
  const [opcao, setOpcao] = useState(lentes[modelo.uso][0]);
  const [vista, setVista] = useState<Vista>("frente");
  const preco = modelo.preco + opcao.soma;

  return (
    <div className="lg:grid lg:grid-cols-[1fr_30rem]">
      <div className="lg:sticky lg:top-0 lg:flex lg:h-[calc(100dvh-5.25rem)] lg:flex-col lg:self-start">
        <div className="grid min-h-64 grow place-items-center overflow-hidden px-2 lg:px-10">
          {vista === "frente" && (
            <div className="pendurado w-full text-[0.8rem] lg:text-[1.2rem]" style={{ viewTransitionName: `oculos-${modelo.slug}` }}>
              <Oculos modelo={modelo} cor={cor} tamanho={tamanho} className="block w-full" />
            </div>
          )}
          {vista === "rosto" && (
            <figure className="w-full max-w-[40rem]">
              <svg
                viewBox="0 0 160 132"
                role="img"
                aria-label={`${modelo.nome} em ${acetatos[cor].nome}, simulado sobre um retrato de frente`}
                className="block w-full rounded-placa"
              >
                <image href="/otica/rosto.avif" width="160" height="160" />
                <g transform="translate(80 64)">
                  <Armacao modelo={modelo} cor={cor} tamanho={tamanho} />
                </g>
              </svg>
              <figcaption className="py-2">Simulação em um rosto com 62 mm entre as pupilas.</figcaption>
            </figure>
          )}
          {vista === "medidas" && (
            <div className="w-full max-w-[44rem]">
              <Medidas modelo={modelo} tamanho={tamanho} cor={cor} />
            </div>
          )}
        </div>
        <fieldset className="border-t-8 border-vinho px-4 py-4 lg:px-10">
          <legend className="sr-only">Vista</legend>
          <div className="flex gap-2">
            {(Object.keys(vistas) as Vista[]).map((v) => (
              <label
                key={v}
                className={`${ficha} grow lg:grow-0 lg:px-6`}
              >
                <input type="radio" name="vista" checked={v === vista} onChange={() => setVista(v)} className="sr-only" />
                {vistas[v]}
              </label>
            ))}
          </div>
        </fieldset>
      </div>

      <div className="bg-cal px-4 pt-8 lg:px-10 lg:pt-14">
        <h1 className="text-5xl lg:text-6xl">{modelo.nome}</h1>
        <p className="mt-3 text-lg">{modelo.descricao}</p>
        <p className="mt-5">
          <span className="text-3xl font-bold">{reais(preco)}</span>
          <span className="ml-3">ou 10x de {reais(preco / 10)} sem juros</span>
        </p>

        <div className="mt-7 space-y-7">
          <EscolhaCor cores={modelo.cores} cor={cor} esgotada={(c) => !temEstoque(modelo, c, tamanho)} aoMudar={setCor} />
          <fieldset>
            <legend className="mb-2 font-semibold">Tamanho</legend>
            <div className="grid gap-2">
              {modelo.tamanhos.map((t) => (
                <Opcao
                  key={t.lente}
                  grupo="tamanho"
                  marcada={t === tamanho}
                  aoMarcar={() => setTamanho(t)}
                  nome={faixas[faixaDe(modelo, t)].nome}
                  nota={`Gravação ${t.lente}-${t.ponte}-${t.haste}`}
                  valor={`${larguraTotal(modelo, t)} mm no total`}
                />
              ))}
            </div>
          </fieldset>
          <fieldset>
            <legend className="mb-2 font-semibold">Lente</legend>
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
        </div>

        <div className="sticky bottom-0 -mx-4 mt-7 border-t-2 border-vinho/20 bg-cal p-4 lg:static lg:mx-0 lg:border-0 lg:px-0">
          <BotaoSacola
            key={`${cor}${tamanho.lente}${opcao.id}`}
            item={{ modelo: modelo.slug, cor, lente: tamanho.lente, opcao: opcao.id, qtd: 1 }}
            disponivel={temEstoque(modelo, cor, tamanho)}
            className="bg-vinho text-cal enabled:hover:bg-verde"
          />
        </div>

        <h2 className="mt-8 text-3xl">Ficha</h2>
        <dl className="mt-3 grid grid-cols-[1fr_auto] pb-12 text-lg">
          {[
            ["Largura total", `${larguraTotal(modelo, tamanho)} mm`],
            ["Altura da lente", `${Math.round(tamanho.lente * modelo.proporcao)} mm`],
            ["Largura da lente", `${tamanho.lente} mm`],
            ["Ponte", `${tamanho.ponte} mm`],
            ["Haste", `${tamanho.haste} mm`],
            ["Espessura do aro", `${modelo.espessura} mm`],
          ].map(([nome, valor]) => (
            <div key={nome} className="col-span-2 grid grid-cols-subgrid border-t-2 border-vinho/20 py-2">
              <dt>{nome}</dt>
              <dd className="text-right font-bold">{valor}</dd>
            </div>
          ))}
        </dl>
      </div>
    </div>
  );
}
