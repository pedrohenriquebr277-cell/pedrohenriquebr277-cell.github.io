"use client";

import { useState } from "react";
import { acetatos, type Cor } from "./catalogo";
import { adicionar, type Item } from "./sacola";

/** Botão de marcar: filtros da vitrine e vistas do produto. */
export const ficha =
  "flex h-11 cursor-pointer items-center justify-center rounded-placa border-2 border-vinho px-3 font-semibold select-none hover:bg-cal has-checked:bg-vinho has-checked:text-cal has-focus-visible:outline-3 has-focus-visible:outline-offset-2";

type PropsOpcao = { grupo: string; marcada: boolean; aoMarcar: () => void; nome: string; nota: string; valor?: string };

/** Linha de escolha única: tamanho, lente, frete e pagamento. */
export function Opcao({ grupo, marcada, aoMarcar, nome, nota, valor }: PropsOpcao) {
  return (
    <label className="flex cursor-pointer items-center justify-between gap-3 rounded-placa border-2 border-vinho/60 px-4 py-2.5 hover:border-vinho has-checked:border-vinho has-checked:bg-vinho has-checked:text-cal has-focus-visible:outline-3 has-focus-visible:outline-offset-2">
      <input type="radio" name={grupo} checked={marcada} onChange={aoMarcar} className="sr-only" />
      <span>
        <span className="block font-semibold">{nome}</span>
        {nota}
      </span>
      <span className="shrink-0">{valor}</span>
    </label>
  );
}

/** Amostra de acetato em CSS, para botões e listas. */
export function Amostra({ cor, className = "size-8" }: { cor: Cor; className?: string }) {
  const { base, manchas } = acetatos[cor];
  return (
    <span
      aria-hidden="true"
      className={`block shrink-0 rounded-full border border-current/60 ${className}`}
      style={{
        background: manchas
          ? `radial-gradient(circle at 25% 30%, ${manchas[0]} 22%, transparent 24%), radial-gradient(circle at 72% 62%, ${manchas[0]} 26%, transparent 28%), radial-gradient(circle at 68% 18%, ${manchas[1]} 16%, transparent 18%), ${base}`
          : cor === "cristal"
            ? "linear-gradient(135deg, #fff 35%, #e6d3d8 50%, #fff 65%)"
            : base,
      }}
    />
  );
}

export function EscolhaCor({
  cores,
  cor,
  esgotada,
  aoMudar,
}: {
  cores: Cor[];
  cor: Cor;
  esgotada?: (cor: Cor) => boolean;
  aoMudar: (cor: Cor) => void;
}) {
  return (
    <fieldset>
      <legend className="mb-2">
        <span className="font-semibold">Acetato:</span> {acetatos[cor].nome}
      </legend>
      <div className="flex flex-wrap gap-1">
        {cores.map((c) => (
          <label
            key={c}
            className="relative grid size-12 cursor-pointer place-items-center rounded-full border-2 border-transparent has-checked:border-current has-focus-visible:outline-3 has-focus-visible:outline-offset-2"
          >
            <input type="radio" name="cor" value={c} checked={c === cor} onChange={() => aoMudar(c)} className="sr-only" />
            <Amostra cor={c} className="size-9" />
            {esgotada?.(c) && <span aria-hidden="true" className="absolute h-0.5 w-11 -rotate-45 bg-current" />}
            <span className="sr-only">
              {acetatos[c].nome}
              {esgotada?.(c) && ", esgotado neste tamanho"}
            </span>
          </label>
        ))}
      </div>
    </fieldset>
  );
}

export function BotaoSacola({ item, disponivel = true, className }: { item: Item; disponivel?: boolean; className: string }) {
  const [aviso, setAviso] = useState<"posto" | "bloqueado">();
  return (
    <div>
      <button
        type="button"
        disabled={!disponivel}
        onClick={() => setAviso(adicionar(item) ? "posto" : "bloqueado")}
        className={`h-13 w-full cursor-pointer rounded-placa px-6 text-lg font-bold disabled:cursor-not-allowed disabled:opacity-60 ${className}`}
      >
        {disponivel ? "Pôr na sacola" : "Esgotado nesta combinação"}
      </button>
      <p role="status" className={aviso ? "mt-3 flex flex-wrap items-center gap-x-3" : "sr-only"}>
        {aviso === "posto" && (
          <>
            Está na sacola.
            <a href="/otica/sacola/" className="py-2 font-bold underline underline-offset-4">
              Ver a sacola
            </a>
          </>
        )}
        {aviso === "bloqueado" && "Seu navegador bloqueou o armazenamento. Libere os dados deste site para usar a sacola."}
      </p>
    </div>
  );
}
