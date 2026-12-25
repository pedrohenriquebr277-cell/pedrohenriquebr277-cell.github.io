"use client";

import { Suspense, useEffect, useRef, useState } from "react";
import { Faixa } from "./azulejos";
import { cardapio, dietas, filtrar, type Dieta } from "./cardapio";
import { MarcaDieta } from "./marca-dieta";
import { abrirPrato, PainelPrato } from "./painel-prato";

const todasDietas = Object.keys(dietas) as Dieta[];

export function Cardapio({ nome }: { nome: React.ReactNode }) {
  const [busca, setBusca] = useState("");
  const [filtros, setFiltros] = useState<Dieta[]>([]);
  const [atual, setAtual] = useState(cardapio[0].slug);
  const indice = useRef<HTMLElement>(null);

  const visiveis = filtrar(busca, filtros);
  const total = visiveis.reduce((soma, c) => soma + c.pratos.length, 0);
  const filtrando = busca.trim() !== "" || filtros.length > 0;
  const marcada = visiveis.some((c) => c.slug === atual) ? atual : visiveis[0]?.slug;
  const secoes = visiveis.map((c) => c.slug).join();

  // Marca a categoria que cruza a faixa logo abaixo da barra fixa.
  useEffect(() => {
    const observador = new IntersectionObserver(
      (entradas) => {
        for (const e of entradas) if (e.isIntersecting) setAtual(e.target.id);
      },
      { rootMargin: "-25% 0px -74%" },
    );
    for (const secao of document.querySelectorAll("main section")) observador.observe(secao);
    return () => observador.disconnect();
  }, [secoes]);

  // Mantém a categoria atual visível na barra rolável do celular.
  useEffect(() => {
    const barra = indice.current;
    const item = barra?.querySelector<HTMLElement>("[aria-current]");
    if (barra && item) barra.scrollTo({ left: item.offsetLeft - 16 });
  }, [marcada, secoes]);

  function limpar() {
    setBusca("");
    setFiltros([]);
  }

  return (
    <>
      <header className="contents lg:sticky lg:top-0 lg:flex lg:h-dvh lg:flex-col lg:overflow-y-auto lg:bg-anil">
        {nome}
        <form role="search" onSubmit={(e) => e.preventDefault()} className="bg-anil px-4 pt-4 pb-3 lg:p-6 lg:pb-4">
          <label htmlFor="busca" className="sr-only">
            Buscar no cardápio
          </label>
          <input
            id="busca"
            type="search"
            value={busca}
            onChange={(e) => setBusca(e.target.value)}
            placeholder="Buscar prato ou ingrediente"
            autoComplete="off"
            enterKeyHint="search"
            className="h-12 w-full border-2 border-rejunte bg-cobalto px-3 text-base placeholder:text-nevoa"
          />
          <fieldset className="mt-3 flex flex-wrap gap-1.5">
            <legend className="sr-only">Mostrar só pratos</legend>
            {todasDietas.map((dieta) => (
              <label
                key={dieta}
                className="flex h-11 cursor-pointer items-center gap-1 border-2 border-rejunte px-2 text-[0.9375rem] select-none hover:border-esmalte has-checked:border-gema has-checked:bg-gema has-checked:font-bold has-checked:text-anil has-focus-visible:outline-3 has-focus-visible:outline-offset-2 has-focus-visible:outline-gema"
              >
                <input
                  type="checkbox"
                  className="sr-only"
                  checked={filtros.includes(dieta)}
                  onChange={(e) => setFiltros(e.target.checked ? [...filtros, dieta] : filtros.filter((f) => f !== dieta))}
                />
                <MarcaDieta dieta={dieta} />
                {dietas[dieta]}
              </label>
            ))}
          </fieldset>
        </form>

        <div className="sticky top-0 z-10 flex border-b-2 border-rejunte bg-anil lg:static lg:block lg:border-0">
          <button
            type="button"
            onClick={() => document.getElementById("busca")?.focus()}
            className="grid h-13 w-13 shrink-0 cursor-pointer place-items-center border-r-2 border-rejunte lg:hidden"
          >
            <span className="sr-only">Ir para a busca</span>
            <svg viewBox="0 0 20 20" aria-hidden="true" className="size-6 fill-none stroke-current stroke-2 [stroke-linecap:round]">
              <path d="M14 8.5a5.5 5.5 0 1 1-11 0a5.5 5.5 0 0 1 11 0ZM12.5 12.5L17.5 17.5" />
            </svg>
          </button>
          <nav ref={indice} aria-label="Categorias" className="relative grow overflow-x-auto [scrollbar-width:none] lg:overflow-visible">
            <ul className="flex lg:flex-col lg:px-3">
              {visiveis.map((c) => (
                <li key={c.slug} className="shrink-0">
                  <a
                    href={`#${c.slug}`}
                    onClick={irParaCategoria}
                    aria-current={c.slug === marcada ? "true" : undefined}
                    className="flex h-13 items-center gap-2 px-3 font-titulo text-lg font-semibold text-nevoa hover:text-esmalte aria-[current]:bg-gema aria-[current]:text-anil lg:h-11 lg:justify-between lg:text-xl"
                  >
                    <span className="translate-y-0.5">{c.nome}</span>
                    <span className="hidden translate-y-0.5 text-lg font-normal tabular-nums lg:inline">{c.pratos.length}</span>
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <p className="hidden p-6 text-nevoa lg:mt-auto lg:block">Escolheu? Chame o garçom: o pedido é feito com ele.</p>
      </header>

      <main className="min-w-0">
        <p role="status" className={filtrando && total > 0 ? "flex items-center justify-between px-4 pt-4 lg:px-10 lg:pt-8" : "sr-only"}>
          {filtrando ? `${total} ${total === 1 ? "prato encontrado" : "pratos encontrados"}` : ""}
          {filtrando && total > 0 && <BotaoLimpar onClick={limpar} />}
        </p>

        {total === 0 && (
          <div className="px-4 py-16 lg:px-10">
            <h2 className="text-3xl font-bold">Isso não tem hoje.</h2>
            <p className="mt-2 max-w-prose text-lg text-nevoa">
              Nenhum prato combina com essa busca e esses filtros. Tente só o ingrediente, como “camarão”, ou pergunte ao garçom.
            </p>
            <div className="mt-4">
              <BotaoLimpar onClick={limpar} />
            </div>
          </div>
        )}

        {visiveis.map((categoria) => (
          <section key={categoria.slug} id={categoria.slug} aria-labelledby={`t-${categoria.slug}`} data-atual={categoria.slug === marcada}>
            {filtrando ? (
              <h2 id={`t-${categoria.slug}`} className="px-4 pt-6 pb-2 text-2xl font-bold lg:px-10 lg:pt-8">
                {categoria.nome}
              </h2>
            ) : (
              <>
                <Faixa categoria={categoria.slug} className="h-12 lg:h-14" />
                <div className="px-4 pt-5 pb-3 lg:px-10 lg:pt-10 lg:pb-6">
                  <h2 id={`t-${categoria.slug}`} className="text-[2.5rem] leading-none font-bold tracking-tight lg:text-6xl">
                    {categoria.nome}
                  </h2>
                  <p className="mt-1 text-lg text-nevoa">{categoria.nota}</p>
                </div>
              </>
            )}
            <ul className="border-t-2 border-rejunte lg:grid lg:grid-cols-2">
              {categoria.pratos.map((prato, i) => (
                <li key={prato.slug} className="border-b-2 border-rejunte lg:odd:border-r-2">
                  <a
                    href={`?prato=${prato.slug}`}
                    onClick={abrirPrato}
                    className="group grid h-full min-h-32 grid-cols-[7.5rem_1fr] hover:bg-anil lg:min-h-44 lg:grid-cols-[11rem_1fr]"
                  >
                    <img
                      src={`/restaurante/${prato.slug}.avif`}
                      alt=""
                      width={352}
                      height={352}
                      loading={categoria === visiveis[0] && i < 4 ? "eager" : "lazy"}
                      className={`size-full object-cover ${prato.esgotado ? "opacity-60 grayscale" : ""}`}
                    />
                    <div className="flex flex-col px-3.5 py-3 lg:p-5">
                      <div className="flex items-baseline justify-between gap-3 font-titulo text-[1.375rem] leading-[1.05] font-semibold lg:text-2xl">
                        <h3 className="underline-offset-4 group-hover:underline">{prato.nome}</h3>
                        <span className={`shrink-0 tabular-nums ${prato.esgotado ? "text-nevoa line-through" : "text-gema"}`}>
                          <span className="sr-only">R$ </span>
                          {prato.preco}
                        </span>
                      </div>
                      <p className="mt-1 leading-snug text-nevoa">{prato.descricao}</p>
                      <p className="mt-auto flex items-center gap-x-2.5 pt-2 text-[0.9375rem]">
                        <span className="mr-auto">
                          {prato.esgotado ? <strong className="bg-esmalte px-1.5 py-0.5 text-anil">Esgotado hoje</strong> : prato.porcao}
                        </span>
                        {prato.dietas.map((d) => (
                          <span key={d}>
                            <MarcaDieta dieta={d} />
                            <span className="sr-only">{dietas[d]}</span>
                          </span>
                        ))}
                      </p>
                    </div>
                  </a>
                </li>
              ))}
              {categoria.pratos.length % 2 === 1 && (
                <li aria-hidden="true" className="hidden border-b-2 border-rejunte lg:block">
                  <Faixa categoria={categoria.slug} modulosVisiveis={4} className="h-full" />
                </li>
              )}
            </ul>
          </section>
        ))}

        <footer className="px-4 py-10 text-nevoa lg:px-10">
          <p className="text-lg text-esmalte lg:hidden">Escolheu? Chame o garçom: o pedido é feito com ele.</p>
          <p className="mt-4 max-w-prose">
            Preços em reais. Tem alergia? Avise o garçom antes de pedir: a cozinha trabalha com peixe, crustáceos, moluscos, leite, ovos,
            glúten e castanhas.
          </p>
          <p className="mt-4">Projeto conceito. O Sarnambi não existe, e as fotos são de bancos de imagem livres.</p>
        </footer>
      </main>

      <Suspense>
        <PainelPrato />
      </Suspense>
    </>
  );
}

/** Vai para a âncora sem empilhar histórico: Voltar sai do cardápio, não percorre cada categoria tocada. */
function irParaCategoria(e: React.MouseEvent<HTMLAnchorElement>) {
  if (e.ctrlKey || e.metaKey || e.shiftKey) return;
  e.preventDefault();
  const { href } = e.currentTarget;
  location.replace(href);
  history.replaceState(null, "", href); // devolve à entrada o estado do Next, que a linha de cima apaga
}

function BotaoLimpar({ onClick }: { onClick: () => void }) {
  return (
    <button type="button" onClick={onClick} className="h-11 cursor-pointer font-bold text-gema underline underline-offset-4">
      Limpar busca e filtros
    </button>
  );
}
