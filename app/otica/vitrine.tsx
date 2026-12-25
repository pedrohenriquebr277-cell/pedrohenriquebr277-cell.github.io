"use client";

import { useSearchParams } from "next/navigation";
import { acetatos, faixaDe, faixas, larguraTotal, modelos, reais, temEstoque, type Cor, type Faixa, type Modelo } from "./catalogo";
import { Amostra, ficha } from "./controles";
import { Oculos } from "./oculos";

const usos = { grau: "Para grau", sol: "De sol" };
const cores = Object.keys(acetatos) as Cor[];
const larguras = Object.keys(faixas) as Faixa[];

type Filtros = { uso: Modelo["uso"][]; largura: Faixa[]; cor: Cor[] };
const semFiltro: Filtros = { uso: [], largura: [], cor: [] };

/** Escolhe a variação que atende a todos os filtros juntos, ou nada. */
export function variacaoPara(modelo: Modelo, { uso, largura, cor }: Filtros) {
  if (uso.length && !uso.includes(modelo.uso)) return;
  for (const c of modelo.cores)
    for (const t of modelo.tamanhos)
      if ((!cor.length || cor.includes(c)) && (!largura.length || largura.includes(faixaDe(modelo, t))) && temEstoque(modelo, c, t))
        return { modelo, cor: c, tamanho: t };
}

/** Os filtros moram no endereço: voltar de um produto encontra a vitrine como estava. */
export function VitrineDoEndereco() {
  const endereco = useSearchParams();
  const lidos = <T extends string>(grupo: keyof Filtros, validos: T[]) => validos.filter((v) => endereco.getAll(grupo).includes(v));
  return <Vitrine filtros={{ uso: lidos("uso", ["grau", "sol"]), largura: lidos("largura", larguras), cor: lidos("cor", cores) }} />;
}

function filtrarPor(filtros: Filtros) {
  const busca = new URLSearchParams(Object.entries(filtros).flatMap(([grupo, valores]) => valores.map((v) => [grupo, v]))).toString();
  history.replaceState(null, "", busca ? `?${busca}` : location.pathname);
}

export function Vitrine({ filtros = semFiltro }: { filtros?: Filtros }) {
  const pecas = modelos.flatMap((m) => variacaoPara(m, filtros) ?? []);
  const filtrando = Object.values(filtros).some((f) => f.length > 0);

  function alternar<G extends keyof Filtros>(grupo: G, valor: Filtros[G][number]) {
    const lista = filtros[grupo] as (typeof valor)[];
    filtrarPor({ ...filtros, [grupo]: lista.includes(valor) ? lista.filter((v) => v !== valor) : [...lista, valor] });
  }

  return (
    <section id="vitrine" aria-labelledby="t-vitrine" className="pt-12 lg:pt-20">
      <div className="px-4 lg:px-10">
        <h2 id="t-vitrine" className="text-5xl lg:text-7xl">
          Vitrine
        </h2>
        <div className="mt-6 flex flex-wrap gap-x-10 gap-y-5">
          <fieldset>
            <legend className="mb-2 font-semibold">Uso</legend>
            <div className="flex gap-2">
              {(["grau", "sol"] as const).map((u) => (
                <label key={u} className={ficha}>
                  <input type="checkbox" className="sr-only" checked={filtros.uso.includes(u)} onChange={() => alternar("uso", u)} />
                  {usos[u]}
                </label>
              ))}
            </div>
          </fieldset>
          <fieldset>
            <legend className="mb-2 font-semibold">Largura da frente</legend>
            <div className="flex gap-2">
              {larguras.map((l) => (
                <label key={l} className={ficha}>
                  <input
                    type="checkbox"
                    className="sr-only"
                    checked={filtros.largura.includes(l)}
                    onChange={() => alternar("largura", l)}
                  />
                  {faixas[l].nome}
                </label>
              ))}
            </div>
          </fieldset>
          <fieldset>
            <legend className="mb-2 font-semibold">Acetato</legend>
            <div className="-mx-1 flex flex-wrap">
              {cores.map((c) => (
                <label
                  key={c}
                  title={acetatos[c].nome}
                  className="grid size-11 cursor-pointer place-items-center rounded-full border-2 border-transparent has-checked:border-vinho has-checked:bg-cal has-focus-visible:outline-3"
                >
                  <input type="checkbox" className="sr-only" checked={filtros.cor.includes(c)} onChange={() => alternar("cor", c)} />
                  <Amostra cor={c} />
                  <span className="sr-only">{acetatos[c].nome}</span>
                </label>
              ))}
            </div>
          </fieldset>
        </div>
        <p role="status" className="mt-5 flex min-h-11 flex-wrap items-center gap-x-5">
          {pecas.length} {pecas.length === 1 ? "modelo" : "modelos"}, todos na mesma escala
          {filtrando && (
            <button
              type="button"
              onClick={() => filtrarPor(semFiltro)}
              className="h-11 cursor-pointer font-bold underline underline-offset-4"
            >
              Limpar filtros
            </button>
          )}
        </p>
      </div>

      {pecas.length === 0 ? (
        <div className="border-b-8 border-vinho px-4 py-14 lg:px-10">
          <p className="font-letreiro text-3xl">Prateleira vazia</p>
          <p className="mt-2 max-w-prose text-lg">
            Nenhuma armação junta esses filtros. Tire um deles: a cor costuma ser o que mais aperta.
          </p>
        </div>
      ) : (
        <ul className="grid grid-cols-2 lg:grid-cols-4">
          {pecas.map(({ modelo, cor, tamanho }) => (
            <li key={modelo.slug}>
              <a href={`/otica/${modelo.slug}/?cor=${cor}&lente=${tamanho.lente}`} className="group block pt-8 lg:pt-14">
                <span className="pendurado block border-b-8 border-vinho px-2 text-[0.4rem] lg:px-6 lg:text-[0.6rem]">
                  <span
                    className="block transition-transform duration-300 ease-out group-hover:-translate-y-2 motion-reduce:transition-none"
                    style={{ viewTransitionName: `oculos-${modelo.slug}` }}
                  >
                    <Oculos modelo={modelo} cor={cor} tamanho={tamanho} className="block w-full" />
                  </span>
                </span>
                <div className="px-4 pt-3 pb-4 lg:px-10">
                  <h3 className="font-letreiro text-xl leading-tight underline-offset-4 group-hover:underline lg:text-3xl">
                    {modelo.nome}
                  </h3>
                  <span className="mt-1 flex flex-wrap items-center justify-between gap-x-3">
                    <span className="text-lg font-bold">{reais(modelo.preco)}</span>
                    <span>
                      {usos[modelo.uso]}, {larguraTotal(modelo, tamanho)}&nbsp;mm
                    </span>
                  </span>
                </div>
              </a>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
