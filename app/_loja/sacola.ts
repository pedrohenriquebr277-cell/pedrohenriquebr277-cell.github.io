import { useSyncExternalStore } from "react";
import { lentes, modelos, type Loja } from "./catalogo";

export const MAXIMO = 5;

export type Item = { modelo: string; lente: number; opcao: string; qtd: number };

/** Junta o item guardado ao catálogo. Nome e preço vêm sempre do catálogo, nunca do que está salvo no navegador. */
export function detalhar(loja: Loja, item: Item) {
  const modelo = modelos.find((m) => m.loja === loja && m.slug === item.modelo);
  const tamanho = modelo?.tamanhos.find((t) => t.lente === item.lente);
  const opcao = modelo && lentes[modelo.uso].find((l) => l.id === item.opcao);
  if (!modelo || !tamanho || tamanho.esgotado || !opcao) return;
  if (!Number.isInteger(item.qtd) || item.qtd < 1) return;
  return { ...item, qtd: Math.min(item.qtd, MAXIMO), modelo, tamanho, opcao, preco: modelo.preco + opcao.soma };
}

export type Linha = NonNullable<ReturnType<typeof detalhar>>;

export function interpretar(loja: Loja, texto: string | null): Item[] {
  try {
    const dados: unknown = JSON.parse(texto ?? "[]");
    if (!Array.isArray(dados)) return [];
    return dados.flatMap((d) => {
      const linha = d && detalhar(loja, d);
      return linha ? { ...d, qtd: linha.qtd } : [];
    });
  } catch {
    return [];
  }
}

const chave = (loja: Loja) => `${loja}:sacola`;

// Última leitura. O React exige a mesma lista enquanto o texto guardado não muda.
let lido: { loja: Loja; texto: string | null; itens: Item[] } | undefined;

function ler(loja: Loja) {
  let texto: string | null = null;
  try {
    texto = localStorage.getItem(chave(loja));
  } catch {
    // Armazenamento bloqueado pelo navegador: a loja segue utilizável, com a sacola vazia.
  }
  if (lido?.loja !== loja || lido.texto !== texto) lido = { loja, texto, itens: interpretar(loja, texto) };
  return lido.itens;
}

const ouvintes = new Set<() => void>();

function assinar(avisar: () => void) {
  ouvintes.add(avisar);
  addEventListener("storage", avisar);
  return () => {
    ouvintes.delete(avisar);
    removeEventListener("storage", avisar);
  };
}

/** Devolve false se o navegador não deixar gravar. */
function gravar(loja: Loja, itens: Item[]) {
  try {
    localStorage.setItem(chave(loja), JSON.stringify(itens));
  } catch {
    return false;
  }
  ouvintes.forEach((avisar) => avisar());
  return true;
}

export const chaveDe = (i: Item) => [i.modelo, i.lente, i.opcao].join("|");

export function adicionar(loja: Loja, novo: Item) {
  const itens = ler(loja);
  const igual = itens.find((i) => chaveDe(i) === chaveDe(novo));
  return gravar(loja, igual ? itens.map((i) => (i === igual ? { ...i, qtd: Math.min(i.qtd + novo.qtd, MAXIMO) } : i)) : [...itens, novo]);
}

/** Quantidade 0 remove o item. */
export const mudarQtd = (loja: Loja, item: Item, qtd: number) =>
  gravar(
    loja,
    ler(loja).flatMap((i) => (chaveDe(i) !== chaveDe(item) ? i : qtd > 0 ? { ...i, qtd: Math.min(qtd, MAXIMO) } : [])),
  );

export const esvaziar = (loja: Loja) => gravar(loja, []);

/** null enquanto a página ainda não leu o navegador (HTML estático e hidratação). */
export function useSacola(loja: Loja) {
  return useSyncExternalStore<Item[] | null>(
    assinar,
    () => ler(loja),
    () => null,
  );
}

export const subtotalDe = (linhas: Linha[]) => linhas.reduce((soma, l) => soma + l.preco * l.qtd, 0);

export const fretes = {
  padrao: { nome: "Padrão", prazo: "5 a 8 dias úteis", preco: 24 },
  expresso: { nome: "Expresso", prazo: "2 a 3 dias úteis", preco: 45 },
};

export type Frete = keyof typeof fretes;
export const FRETE_GRATIS = 600;

export const precoFrete = (frete: Frete, subtotal: number) => (frete === "padrao" && subtotal >= FRETE_GRATIS ? 0 : fretes[frete].preco);

/** Pix tem 5% de desconto nos produtos. Preços são reais inteiros, então o resultado cai exato no centavo. */
export const descontoPix = (subtotal: number) => (subtotal * 5) / 100;
